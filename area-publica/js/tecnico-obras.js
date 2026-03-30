// ==============================================================
//  DADOS DOS PDFs POR CLASSE
// ==============================================================
const dadosPdf = {
    10: {
        titulo: 'Plano Curricular — 10ª Classe',
        descricao: 'Técnico de Obras · 10ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-10-classe.pdf'
    },
    11: {
        titulo: 'Plano Curricular — 11ª Classe',
        descricao: 'Técnico de Obras · 11ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-11-classe.pdf'
    },
    12: {
        titulo: 'Plano Curricular — 12ª Classe',
        descricao: 'Técnico de Obras · 12ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-12-classe.pdf'
    },
    13: {
        titulo: 'Plano Curricular — 13ª Classe',
        descricao: 'Técnico de Obras · 13ª Classe · Ano Lectivo 2025-2026',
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

    // Animação de fade out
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
        titulo: "Técnico de Obras",
        descricao: "Atua na execução e fiscalização de obras civis, garantindo qualidade e cumprimento de prazos.",
        competencias: ["Gestão", "Execução", "Supervisão"],
        imagem: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
        imagemFallback: "fas fa-hard-hat"
    },
    {
        id: 2,
        titulo: "Encarregado de Obra",
        descricao: "Coordena equipas de trabalho e supervisiona todas as etapas da construção.",
        competencias: ["Liderança", "Coordenação", "Gestão"],
        imagem: "https://images.unsplash.com/photo-1541976590-713941681591?w=800&q=80",
        imagemFallback: "fas fa-users-cog"
    },
    {
        id: 3,
        titulo: "Orçamentista",
        descricao: "Elabora orçamentos, planilhas de custos e acompanha financeiramente as obras.",
        competencias: ["Cálculo", "Orçamentos", "Controlo"],
        imagem: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
        imagemFallback: "fas fa-calculator"
    },
    {
        id: 4,
        titulo: "Fiscal de Obras",
        descricao: "Fiscaliza a execução das obras, garantindo conformidade com projetos e normas.",
        competencias: ["Qualidade", "Fiscalização", "Controlo"],
        imagem: "https://images.unsplash.com/photo-1581094794329-8114a89d3f31?w=800&q=80",
        imagemFallback: "fas fa-clipboard-check"
    },
    {
        id: 5,
        titulo: "Assistente de Projectista",
        descricao: "Auxilia na elaboração de projetos arquitetônicos e estruturais utilizando CAD/BIM.",
        competencias: ["CAD/BIM", "Projectos", "Detalhamento"],
        imagem: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&q=80",
        imagemFallback: "fas fa-drafting-compass"
    },
    {
        id: 6,
        titulo: "Gestor de Manutenção",
        descricao: "Coordena a manutenção predial e industrial, planeando intervenções e reparos.",
        competencias: ["Manutenção", "Gestão", "Planeamento"],
        imagem: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
        imagemFallback: "fas fa-tools"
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
            curso: "Técnico de Obras (Turma 2018)",
            empresa: "Construtora Angola - Encarregado",
            estrelas: 5,
            texto: "O curso de Técnico de Obras no IPIKK me deu todas as ferramentas para atuar no mercado de construção civil. Os professores são experientes e a formação prática é excelente."
        },
        {
            nome: "Maria Santos",
            curso: "Técnico de Obras (Turma 2019)",
            empresa: "FADCOM - Fiscal de Obras",
            estrelas: 5,
            texto: "A formação no IPIKK foi fundamental para minha carreira. Hoje atuo como fiscal de obras e aplico diariamente os conhecimentos adquiridos durante o curso."
        },
        {
            nome: "António Ferreira",
            curso: "Técnico de Obras (Turma 2017)",
            empresa: "Construtora Moderna - Gestor de Projetos",
            estrelas: 4.5,
            texto: "Excelente instituição! O curso é completo e prepara o aluno para os desafios reais do mercado de trabalho. Recomendo a todos."
        },
        {
            nome: "Paulo Gomes",
            curso: "Técnico de Obras (Turma 2020)",
            empresa: "Auto-Serviço - Orçamentista",
            estrelas: 5,
            texto: "O IPIKK me proporcionou uma base sólida em gestão de obras e orçamentação. Hoje trabalho na área e sou grato pela formação de qualidade."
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