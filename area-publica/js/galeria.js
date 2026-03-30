/* ===== CONTROLLER PRINCIPAL ===== */
const galeriaController = {
    // Elementos DOM
    elementos: {
        botaoMenu: null,
        menuMobile: null,
        fecharMenu: null,
        cabecalho: null,
        botaoTopo: null,
        botoesFiltro: null,
        itensGaleria: null,
        semResultados: null,
        lightbox: null,
        conteudoLightbox: null,
        legendaLightbox: null,
        fecharLightbox: null,
        setaAnterior: null,
        setaProximo: null
    },

    // Variáveis de controle
    itensVisiveis: [],
    indiceAtual: 0,

    // Inicialização
    init: function() {
        this.capturarElementos();
        this.configurarEventos();
        this.estadoInicial();
    },

    // Capturar elementos do DOM
    capturarElementos: function() {
        this.elementos.botaoMenu = document.getElementById('botaoMenu');
        this.elementos.menuMobile = document.getElementById('menuMobile');
        this.elementos.fecharMenu = document.getElementById('fecharMenu');
        this.elementos.cabecalho = document.getElementById('cabecalho');
        this.elementos.botaoTopo = document.getElementById('botaoTopo');
        this.elementos.botoesFiltro = document.querySelectorAll('.botao-filtro');
        this.elementos.itensGaleria = document.querySelectorAll('.item-galeria');
        this.elementos.semResultados = document.getElementById('semResultados');
        this.elementos.lightbox = document.getElementById('lightbox');
        this.elementos.conteudoLightbox = document.getElementById('conteudoLightbox');
        this.elementos.legendaLightbox = document.getElementById('legendaLightbox');
        this.elementos.fecharLightbox = document.getElementById('fecharLightbox');
        this.elementos.setaAnterior = document.getElementById('setaAnterior');
        this.elementos.setaProximo = document.getElementById('setaProximo');
    },

    // Estado inicial
    estadoInicial: function() {
        if (this.elementos.botaoTopo) {
            this.elementos.botaoTopo.style.opacity = '0';
            this.elementos.botaoTopo.style.pointerEvents = 'none';
        }
        
        // Garantir que o lightbox comece fechado
        if (this.elementos.lightbox) {
            this.elementos.lightbox.classList.remove('ativo');
        }
    },

    // Configurar eventos
    configurarEventos: function() {
        this.eventoMenuMobile();
        this.eventoScroll();
        this.eventoBotaoTopo();
        this.eventoFiltros();
        this.eventoBotoesAcao();
        this.eventoLightbox();
    },

    // ===== MENU MOBILE =====
    eventoMenuMobile: function() {
        if (this.elementos.botaoMenu && this.elementos.menuMobile && this.elementos.fecharMenu) {
            this.elementos.botaoMenu.addEventListener('click', () => {
                this.elementos.menuMobile.classList.add('ativo');
            });

            this.elementos.fecharMenu.addEventListener('click', () => {
                this.elementos.menuMobile.classList.remove('ativo');
            });
        }
    },

    // ===== SCROLL =====
    eventoScroll: function() {
        window.addEventListener('scroll', () => {
            this.controlarCabecalho();
            this.controlarBotaoTopo();
        });
    },

    controlarCabecalho: function() {
        if (this.elementos.cabecalho) {
            this.elementos.cabecalho.classList.toggle('rolado', window.scrollY > 50);
        }
    },

    controlarBotaoTopo: function() {
        if (this.elementos.botaoTopo) {
            const mostrar = window.scrollY > 300;
            this.elementos.botaoTopo.style.opacity = mostrar ? '1' : '0';
            this.elementos.botaoTopo.style.pointerEvents = mostrar ? 'auto' : 'none';
        }
    },

    // ===== BOTÃO TOPO =====
    eventoBotaoTopo: function() {
        if (this.elementos.botaoTopo) {
            this.elementos.botaoTopo.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    },

    // ===== FILTROS =====
    eventoFiltros: function() {
        if (this.elementos.botoesFiltro.length > 0) {
            this.elementos.botoesFiltro.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.aplicarFiltro(e.target);
                });
            });
        }
    },

    aplicarFiltro: function(botaoAtivo) {
        // Atualizar botões ativos
        this.elementos.botoesFiltro.forEach(b => b.classList.remove('ativo'));
        botaoAtivo.classList.add('ativo');

        // Filtrar itens
        const categoria = botaoAtivo.dataset.filtro;
        let visiveis = 0;

        this.elementos.itensGaleria.forEach((item, i) => {
            const pertence = categoria === 'todos' || item.dataset.categoria === categoria;
            
            if (pertence) {
                item.classList.remove('oculto');
                item.style.animationDelay = (visiveis * 0.07) + 's';
                item.style.animation = 'none';
                void item.offsetWidth; // Forçar reflow
                item.style.animation = '';
                visiveis++;
            } else {
                item.classList.add('oculto');
            }
        });

        // Mostrar mensagem se não houver resultados
        if (this.elementos.semResultados) {
            this.elementos.semResultados.style.display = visiveis === 0 ? 'block' : 'none';
        }
    },

    // ===== BOTÕES DE AÇÃO (EXPANDIR E BAIXAR) =====
    eventoBotoesAcao: function() {
        // Botões expandir - abrir lightbox
        document.querySelectorAll('.botao-expandir').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // Impedir que o clique se propague
                e.preventDefault();
                
                const item = btn.closest('.item-galeria');
                if (item) {
                    this.abrirLightbox(item);
                }
            });
        });

        // Botões baixar - download da imagem
        document.querySelectorAll('.botao-baixar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                
                const item = btn.closest('.item-galeria');
                if (!item) return;
                
                const img = item.querySelector('img');
                const legenda = item.dataset.legenda || 'imagem';
                
                if (img && img.src) {
                    // Mostrar feedback visual
                    btn.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        btn.style.transform = '';
                    }, 200);
                    
                    // Download da imagem
                    this.baixarImagem(img.src, legenda);
                }
            });
        });
    },

    // Função auxiliar para download de imagem
    baixarImagem: function(url, nomeArquivo) {
        // Tentar download via fetch
        fetch(url)
            .then(response => response.blob())
            .then(blob => {
                // Criar URL temporária para o blob
                const blobUrl = URL.createObjectURL(blob);
                
                // Criar link de download
                const link = document.createElement('a');
                link.href = blobUrl;
                link.download = nomeArquivo.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.jpg';
                
                // Adicionar ao DOM, clicar e remover
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Limpar URL temporária
                URL.revokeObjectURL(blobUrl);
            })
            .catch(() => {
                // Fallback: abrir em nova aba se o download falhar
                window.open(url, '_blank');
            });
    },

    // ===== LIGHTBOX =====
    eventoLightbox: function() {
        if (!this.elementos.lightbox) return;

        // Clique na imagem (wrapper) para abrir lightbox
        this.elementos.itensGaleria.forEach(item => {
            const imagemWrapper = item.querySelector('.envoltorio-imagem');
            if (imagemWrapper) {
                imagemWrapper.addEventListener('click', (e) => {
                    // Não abrir se clicou nos botões
                    if (e.target.closest('.botao-acao')) return;
                    this.abrirLightbox(item);
                });
            }
        });

        // Botões de navegação
        if (this.elementos.setaAnterior) {
            this.elementos.setaAnterior.addEventListener('click', (e) => {
                e.stopPropagation();
                this.navegarLightbox('anterior');
            });
        }

        if (this.elementos.setaProximo) {
            this.elementos.setaProximo.addEventListener('click', (e) => {
                e.stopPropagation();
                this.navegarLightbox('proximo');
            });
        }

        // Fechar lightbox com botão X
        if (this.elementos.fecharLightbox) {
            this.elementos.fecharLightbox.addEventListener('click', (e) => {
                e.stopPropagation();
                this.fecharLightbox();
            });
        }

        // Fechar ao clicar fora da imagem
        this.elementos.lightbox.addEventListener('click', (e) => {
            if (e.target === this.elementos.lightbox) {
                this.fecharLightbox();
            }
        });

        // Teclado
        document.addEventListener('keydown', (e) => {
            if (!this.elementos.lightbox.classList.contains('ativo')) return;
            
            if (e.key === 'Escape') {
                this.fecharLightbox();
            }
            if (e.key === 'ArrowLeft') {
                this.navegarLightbox('anterior');
            }
            if (e.key === 'ArrowRight') {
                this.navegarLightbox('proximo');
            }
        });
    },

    itensAtuais: function() {
        return [...this.elementos.itensGaleria].filter(i => !i.classList.contains('oculto'));
    },

    abrirLightbox: function(item) {
        if (!item) return;
        
        this.itensVisiveis = this.itensAtuais();
        this.indiceAtual = this.itensVisiveis.indexOf(item);
        this.renderizarLightbox();
        this.elementos.lightbox.classList.add('ativo');
        document.body.style.overflow = 'hidden'; // Impedir scroll da página
    },

    renderizarLightbox: function() {
        const item = this.itensVisiveis[this.indiceAtual];
        if (!item) return;
        
        const img = item.querySelector('img');
        const legenda = item.dataset.legenda || 'Imagem';

        if (img && img.src) {
            // Imagem em alta resolução para o lightbox
            let srcAlta = img.src;
            
            // Aumentar resolução se for do Unsplash
            if (srcAlta.includes('w=400')) {
                srcAlta = srcAlta.replace('w=400', 'w=1200');
            } else if (srcAlta.includes('w=300')) {
                srcAlta = srcAlta.replace('w=300', 'w=1200');
            } else if (srcAlta.includes('&w=')) {
                srcAlta = srcAlta.replace(/&w=\d+/, '&w=1200');
            }
            
            this.elementos.conteudoLightbox.innerHTML = `<img src="${srcAlta}" alt="${legenda}" class="imagem-lightbox" onclick="event.stopPropagation()">`;
        }

        this.elementos.legendaLightbox.textContent = legenda;

        // Mostrar/esconder setas de navegação
        if (this.elementos.setaAnterior && this.elementos.setaProximo) {
            const temSetas = this.itensVisiveis.length > 1;
            this.elementos.setaAnterior.style.display = temSetas ? 'flex' : 'none';
            this.elementos.setaProximo.style.display = temSetas ? 'flex' : 'none';
        }
    },

    navegarLightbox: function(direcao) {
        if (this.itensVisiveis.length === 0) return;
        
        if (direcao === 'anterior') {
            this.indiceAtual = (this.indiceAtual - 1 + this.itensVisiveis.length) % this.itensVisiveis.length;
        } else {
            this.indiceAtual = (this.indiceAtual + 1) % this.itensVisiveis.length;
        }
        this.renderizarLightbox();
    },

    fecharLightbox: function() {
        this.elementos.lightbox.classList.remove('ativo');
        document.body.style.overflow = ''; // Restaurar scroll
        
        // Limpar conteúdo após a animação
        setTimeout(() => {
            if (!this.elementos.lightbox.classList.contains('ativo')) {
                this.elementos.conteudoLightbox.innerHTML = '';
            }
        }, 300);
    }
};

/* ===== INICIALIZAÇÃO ===== */
document.addEventListener('DOMContentLoaded', function() {
    galeriaController.init();
});