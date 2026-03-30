// ==============================================================
//  DADOS DOS PDFs POR CLASSE
// ==============================================================
const dadosPdf = {
    10: {
        titulo: 'Plano Curricular — 10ª Classe',
        descricao: 'Gestão de Sistemas Informáticos · 10ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-10-classe.pdf'
    },
    11: {
        titulo: 'Plano Curricular — 11ª Classe',
        descricao: 'Gestão de Sistemas Informáticos · 11ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-11-classe.pdf'
    },
    12: {
        titulo: 'Plano Curricular — 12ª Classe',
        descricao: 'Gestão de Sistemas Informáticos · 12ª Classe · Ano Lectivo 2025-2026',
        url: 'documentos/plano-curricular-12-classe.pdf'
    },
    13: {
        titulo: 'Plano Curricular — 13ª Classe',
        descricao: 'Gestão de Sistemas Informáticos · 13ª Classe · Ano Lectivo 2025-2026',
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
        titulo: "Administrador de Sistemas",
        descricao: "Gerencia servidores, sistemas operativos e infraestrutura de TI em empresas.",
        competencias: ["Linux", "Windows Server", "Virtualização"],
        imagem: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
        imagemFallback: "fas fa-server"
    },
    {
        id: 2,
        titulo: "Analista de Redes",
        descricao: "Projeta, implementa e mantém redes de computadores e comunicação de dados.",
        competencias: ["TCP/IP", "Roteamento", "Switching"],
        imagem: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
        imagemFallback: "fas fa-network-wired"
    },
    {
        id: 3,
        titulo: "Gestor de Bases de Dados",
        descricao: "Administra e otimiza bases de dados, garantindo integridade e performance.",
        competencias: ["SQL", "Oracle", "MySQL"],
        imagem: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
        imagemFallback: "fas fa-database"
    },
    {
        id: 4,
        titulo: "Analista de Segurança Informática",
        descricao: "Implementa políticas de segurança, firewalls e monitoriza ameaças.",
        competencias: ["Firewall", "Criptografia", "Pentest"],
        imagem: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
        imagemFallback: "fas fa-shield-alt"
    },
    {
        id: 5,
        titulo: "Gestor de Projetos de TI",
        descricao: "Coordena equipas e projetos de tecnologia, garantindo prazos e qualidade.",
        competencias: ["Metodologias Ágeis", "PMBOK", "Liderança"],
        imagem: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
        imagemFallback: "fas fa-tasks"
    },
    {
        id: 6,
        titulo: "Analista de Suporte N2/N3",
        descricao: "Presta suporte avançado a utilizadores e resolve problemas complexos de TI.",
        competencias: ["Diagnóstico", "Resolução", "Documentação"],
        imagem: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
        imagemFallback: "fas fa-headset"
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
            curso: "Gestão de Sistemas Informáticos (Turma 2018)",
            empresa: "Empresa X - Administrador de Sistemas",
            estrelas: 5,
            texto: "O curso de Gestão de Sistemas Informáticos no IPIKK me preparou para os desafios do mercado. Hoje trabalho como administrador de servidores Linux."
        },
        {
            nome: "Maria Santos",
            curso: "Gestão de Sistemas Informáticos (Turma 2019)",
            empresa: "Angola Cables - Analista de Redes",
            estrelas: 5,
            texto: "A formação em redes e infraestrutura foi fundamental para minha carreira. O IPIKK tem excelentes laboratórios e professores qualificados."
        },
        {
            nome: "António Ferreira",
            curso: "Gestão de Sistemas Informáticos (Turma 2017)",
            empresa: "Banco Angolano - Gestor de Bases de Dados",
            estrelas: 4.5,
            texto: "Excelente curso! A parte de administração de bases de dados é muito completa. Recomendo a todos que desejam atuar na área."
        },
        {
            nome: "Paulo Gomes",
            curso: "Gestão de Sistemas Informáticos (Turma 2020)",
            empresa: "Consultoria TI - Analista de Segurança",
            estrelas: 5,
            texto: "O IPIKK me deu a base necessária para atuar em segurança informática. Hoje trabalho com firewall e proteção de dados."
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