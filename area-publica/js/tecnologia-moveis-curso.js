// ==============================================================
//  DADOS DOS PDFs POR CLASSE
// ==============================================================
const dadosPdf = {
    10: {
        titulo: 'Plano Curricular — 10ª Classe',
        descricao: 'Tecnologia de Móveis · 10ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-10-classe.pdf'
    },
    11: {
        titulo: 'Plano Curricular — 11ª Classe',
        descricao: 'Tecnologia de Móveis · 11ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-11-classe.pdf'
    },
    12: {
        titulo: 'Plano Curricular — 12ª Classe',
        descricao: 'Tecnologia de Móveis · 12ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-12-classe.pdf'
    },
    13: {
        titulo: 'Plano Curricular — 13ª Classe',
        descricao: 'Tecnologia de Móveis · 13ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-13-classe.pdf'
    }
};

let classeActiva = 10;

// ==============================================================
//  FUNÇÕES DO PLANO CURRICULAR
// ==============================================================
function atualizarPdf(classe) {
    const dados = dadosPdf[classe];
    const container = document.getElementById('conteudoPlano');

    if (!container || !dados) return;

    container.style.opacity = '0';
    container.style.transform = 'translateY(8px)';

    setTimeout(() => {
        container.innerHTML = `
            <div class="bloco-documento-pdf">
                <div class="info-pdf">
                    <div class="icone-pdf">
                        <i class="fas fa-file-pdf"></i>
                    </div>
                    <div class="textos-pdf">
                        <span class="rotulo-pdf">Documento Oficial</span>
                        <span class="titulo-pdf">${dados.titulo}</span>
                        <span class="descricao-pdf">${dados.descricao}</span>
                    </div>
                </div>
                <a href="${dados.url}" class="botao-ver-documento" target="_blank" download>
                    <i class="fas fa-download"></i>
                    Baixar PDF
                </a>
            </div>
        `;

        container.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 180);
}

function inicializarAbasPlano() {
    const botoesAba = document.querySelectorAll('.botao-aba');
    
    botoesAba.forEach(btn => {
        btn.addEventListener('click', function () {
            const classe = parseInt(this.dataset.classe);
            if (classe === classeActiva) return;

            botoesAba.forEach(b => b.classList.remove('ativo'));
            this.classList.add('ativo');

            classeActiva = classe;
            atualizarPdf(classe);
        });
    });
}

// ==============================================================
//  DADOS DAS SAÍDAS PROFISSIONAIS COM IMAGENS
// ==============================================================
const dadosSaidas = [
    {
        id: 1,
        titulo: "Marceneiro",
        descricao: "Constrói e repara móveis e objetos de madeira, utilizando técnicas tradicionais e modernas.",
        competencias: ["Marcenaria", "Entalhe", "Acabamento"],
        imagem: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
        imagemFallback: "fas fa-hammer"
    },
    {
        id: 2,
        titulo: "Designer de Móveis",
        descricao: "Cria projetos e desenhos técnicos de móveis, considerando estética, funcionalidade e ergonomia.",
        competencias: ["Design", "SketchUp", "Ergonomia"],
        imagem: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&q=80",
        imagemFallback: "fas fa-pencil-ruler"
    },
    {
        id: 3,
        titulo: "Operador de Máquinas",
        descricao: "Opera máquinas industriais para corte, fresagem e acabamento de peças de madeira.",
        competencias: ["CNC", "Serras", "Fresadoras"],
        imagem: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
        imagemFallback: "fas fa-industry"
    },
    {
        id: 4,
        titulo: "Restaurador de Móveis",
        descricao: "Restaura e conserva móveis antigos, preservando técnicas e estilos originais.",
        competencias: ["Restauro", "Conservação", "Acabamento"],
        imagem: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        imagemFallback: "fas fa-brush"
    },
    {
        id: 5,
        titulo: "Técnico em Acabamentos",
        descricao: "Aplica técnicas de pintura, verniz e outros acabamentos em móveis e peças de madeira.",
        competencias: ["Pintura", "Verniz", "Lixamento"],
        imagem: "https://images.unsplash.com/photo-1581092335871-4c7ff2f3f7f0?w=800&q=80",
        imagemFallback: "fas fa-fill-drip"
    },
    {
        id: 6,
        titulo: "Gestor de Produção Moveleira",
        descricao: "Coordena equipas e processos de produção na indústria moveleira, garantindo qualidade e prazos.",
        competencias: ["Gestão", "Produção", "Qualidade"],
        imagem: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
        imagemFallback: "fas fa-tasks"
    }
];

// ==============================================================
//  FUNÇÃO PARA RENDERIZAR SAÍDAS PROFISSIONAIS
// ==============================================================
function renderizarSaidas() {
    const grade = document.getElementById('gradeSaidas');
    if (!grade) return;

    grade.innerHTML = dadosSaidas.map(saida => {
        const temImagem = saida.imagem && saida.imagem !== 'null' && saida.imagem !== null;
        
        let imagemHtml;
        if (temImagem) {
            imagemHtml = `<div class="imagem-saida"><img src="${saida.imagem}" alt="${saida.titulo}" onerror="this.parentElement.innerHTML='<div class=imagem-saida-fallback><i class=${saida.imagemFallback}></i></div>'"></div>`;
        } else {
            imagemHtml = `<div class="imagem-saida-fallback"><i class="${saida.imagemFallback}"></i></div>`;
        }
        
        const competenciasHtml = saida.competencias
            .map(comp => `<span class="etiqueta-competencia">${comp}</span>`)
            .join('');

        return `
            <div class="cartao-saida" data-id="${saida.id}">
                ${imagemHtml}
                <div class="cabecalho-saida">
                    <h3 class="titulo-saida">${saida.titulo}</h3>
                </div>
                <div class="corpo-saida">
                    <p class="descricao-saida">${saida.descricao}</p>
                    <div class="competencias-saida">
                        ${competenciasHtml}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ==============================================================
//  FUNÇÃO PARA INICIALIZAR DEPOIMENTOS
// ==============================================================
function inicializarDepoimentos() {
    const depoimentos = [
        {
            nome: "João Silva",
            curso: "Tecnologia de Móveis (Turma 2018)",
            empresa: "Móveis Silva - Marceneiro",
            estrelas: 5,
            texto: "O curso de Tecnologia de Móveis no IPIKK me deu as bases sólidas para atuar no mercado. Hoje tenho minha própria oficina de móveis planejados."
        },
        {
            nome: "Maria Santos",
            curso: "Tecnologia de Móveis (Turma 2019)",
            empresa: "Design Moveleiro - Designer",
            estrelas: 5,
            texto: "A formação em design de móveis foi fundamental para minha carreira. O IPIKK tem excelentes professores e infraestrutura."
        },
        {
            nome: "António Ferreira",
            curso: "Tecnologia de Móveis (Turma 2017)",
            empresa: "Fábrica de Móveis Moderna - Supervisor",
            estrelas: 4.5,
            texto: "Excelente curso! A parte prática de marcenaria é muito completa. Recomendo a todos que desejam atuar na área."
        },
        {
            nome: "Paulo Gomes",
            curso: "Tecnologia de Móveis (Turma 2020)",
            empresa: "Restauro & Cia - Restaurador",
            estrelas: 5,
            texto: "O IPIKK me deu a base necessária para atuar como restaurador de móveis antigos. Hoje trabalho com peças de valor histórico."
        }
    ];

    const nomeEl = document.getElementById('nome-alumni');
    const cursoEl = document.getElementById('curso-alumni');
    const empresaEl = document.getElementById('empresa-alumni');
    const textoEl = document.getElementById('texto-depoimento');
    const estrelasEl = document.getElementById('bloco-estrelas');
    const pontosContainer = document.getElementById('pontos-indicadores');
    const botaoAnterior = document.getElementById('botao-anterior');
    const botaoProximo = document.getElementById('botao-proximo');

    if (!nomeEl || !pontosContainer) return;

    let indiceAtual = 0;
    let intervalo;

    function renderizarEstrelas(quantidade) {
        let estrelas = '';
        const cheias = Math.floor(quantidade);
        const meia = quantidade % 1 !== 0;
        
        for (let i = 0; i < cheias; i++) {
            estrelas += '<i class="fas fa-star"></i>';
        }
        if (meia) {
            estrelas += '<i class="fas fa-star-half-alt"></i>';
        }
        const vazias = 5 - Math.ceil(quantidade);
        for (let i = 0; i < vazias; i++) {
            estrelas += '<i class="far fa-star"></i>';
        }
        return estrelas;
    }

    function mostrarDepoimento(i) {
        const dep = depoimentos[i];
        nomeEl.textContent = dep.nome;
        cursoEl.textContent = dep.curso;
        empresaEl.textContent = dep.empresa;
        textoEl.textContent = dep.texto;
        estrelasEl.innerHTML = renderizarEstrelas(dep.estrelas);
        
        document.querySelectorAll('.ponto').forEach((ponto, j) => {
            if (j === i) {
                ponto.classList.add('ativo');
            } else {
                ponto.classList.remove('ativo');
            }
        });
    }

    function iniciarLoop() {
        if (intervalo) clearInterval(intervalo);
        intervalo = setInterval(() => {
            indiceAtual = (indiceAtual + 1) % depoimentos.length;
            mostrarDepoimento(indiceAtual);
        }, 5000);
    }

    pontosContainer.innerHTML = '';
    depoimentos.forEach((_, i) => {
        const p = document.createElement('span');
        p.className = 'ponto' + (i === 0 ? ' ativo' : '');
        p.addEventListener('click', () => {
            indiceAtual = i;
            mostrarDepoimento(i);
            clearInterval(intervalo);
            iniciarLoop();
        });
        pontosContainer.appendChild(p);
    });

    if (botaoAnterior) {
        botaoAnterior.addEventListener('click', () => {
            indiceAtual = (indiceAtual - 1 + depoimentos.length) % depoimentos.length;
            mostrarDepoimento(indiceAtual);
            clearInterval(intervalo);
            iniciarLoop();
        });
    }

    if (botaoProximo) {
        botaoProximo.addEventListener('click', () => {
            indiceAtual = (indiceAtual + 1) % depoimentos.length;
            mostrarDepoimento(indiceAtual);
            clearInterval(intervalo);
            iniciarLoop();
        });
    }

    mostrarDepoimento(0);
    iniciarLoop();
}

// ==============================================================
//  FUNÇÃO PARA CORRIGIR LINKS
// ==============================================================
function corrigirLinks() {
    const mapeamentoLinks = {
        'ipikk-oferta-formativa.html': 'oferta-formativa.html',
        'ipikk-construcao-civil.html': 'construcao-civil.html',
        'ipikk-tecnico-de-obras.html': 'construcao-civil-obras.html',
        'ipikk-desenhador-de-projectista.html': 'construcao-civil-desenhador.html',
        'ipikk-electricidade.html': 'eletricidade.html',
        'ipikk-energia-instalacoes-electricas.html': 'eletricidade-instalacoes.html',
        'ipikk-mecanica.html': 'mecanica.html',
        'ipikk-frio-climatizacao.html': 'mecanica-climatizacao.html',
        'ipikk-informatica-area.html': 'informatica.html',
        'ipikk-gestao-sistemas-informaticos.html': 'informatica-gestao-sistemas.html',
        'ipikk-informatica.html': 'informatica-tecnico.html',
        'ipikk-Tecnologia-moveis.html': 'tecnologia-moveis.html',
        'ipikk-tecnologia-moveis-curso.html': 'tecnologia-moveis-curso.html',
        'ipikk-sobre-quem-somos.html': 'sobre-nos.html',
        'ipikk-institucional-perfil-dir.html': 'diretor.html',
        'ipikk-institucional-orgao-directivo.html': 'orgaos-diretivos.html',
        'ipikk-institucional-ex-directores.html': 'ex-diretores.html',
        'ipikk-normativos.html': 'normativos.html',
        'ipikk-escolas-afiliadas.html': 'escolas-afiliadas.html',
        'ipikk-galeria-percurso.html': 'percurso.html',
        'ipikk-Galeria-Alumni.html': 'galeria-alumni.html',
        'ipikk-Noticias.html': 'noticias.html',
        'ipikk-Galeria.html': 'galeria.html',
        'ipikk-Contactos.html': 'contatos.html',
        'ipikk-area-restrita.html': 'area-restrita.html'
    };
    
    document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        
        for (const [antigo, novo] of Object.entries(mapeamentoLinks)) {
            if (href && href.includes(antigo)) {
                link.setAttribute('href', novo);
                break;
            }
        }
    });
}

// ==============================================================
//  FUNÇÃO DE INICIALIZAÇÃO
// ==============================================================
function inicializar() {
    if (document.getElementById('conteudoPlano')) {
        atualizarPdf(classeActiva);
        inicializarAbasPlano();
    }

    if (document.getElementById('gradeSaidas')) {
        renderizarSaidas();
    }

    if (document.getElementById('nome-alumni')) {
        inicializarDepoimentos();
    }

    corrigirLinks();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.cartao-sobre, .cartao-saida, .cartao-projecto').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}