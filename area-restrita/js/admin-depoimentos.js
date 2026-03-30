   // ============================================
    // DADOS DOS DEPOIMENTOS
    // ============================================
    let depoimentos = [
        {
            id: 1,
            nome: "João Silva",
            curso_id: 1, // Técnico de Obras
            turma: "2018",
            empresa: "ENDE - Electricista",
            avaliacao: 5,
            texto: "O curso no IPIKK transformou minha carreira profissional. A formação técnica de qualidade me preparou para os desafios do mercado de trabalho. Hoje, como electricista na ENDE, aplico diariamente os conhecimentos adquiridos.",
            foto: null,
            destaque: true
        },
        {
            id: 2,
            nome: "Maria Santos",
            curso_id: 5, // Gestão de Sistemas Informáticos
            turma: "2019",
            empresa: "ITEL - Gestora de Sistemas",
            avaliacao: 4.5,
            texto: "A formação em Gestão de Sistemas Informáticos foi fundamental para minha carreira. Os professores são excelentes e a estrutura do curso é muito atualizada. Recomendo a todos que buscam uma formação de qualidade.",
            foto: null,
            destaque: true
        },
        {
            id: 3,
            nome: "António Ferreira",
            curso_id: 1, // Técnico de Obras
            turma: "2017",
            empresa: "FADCOM - Coordenador de Obras",
            avaliacao: 5,
            texto: "Sou grato ao IPIKK pela formação sólida que recebi. O curso de Técnico de Obras me proporcionou as competências necessárias para coordenar projetos de construção. A metodologia prática fez toda a diferença.",
            foto: null,
            destaque: false
        }
    ];

    // Cursos (mesmos da página de cursos)
    let cursos = [
        { id: 1, nome: "Técnico de Obras" },
        { id: 2, nome: "Desenhador Projectista" },
        { id: 3, nome: "Energia e Instalações Eléctricas" },
        { id: 4, nome: "Frio e Climatização" },
        { id: 5, nome: "Gestão de Sistemas Informáticos" },
        { id: 6, nome: "Técnico de Informática" },
        { id: 7, nome: "Tecnologias de Móveis" }
    ];

    // ============================================
    // FUNÇÕES DE RENDERIZAÇÃO
    // ============================================

    function renderizarDepoimentos() {
        const container = document.getElementById('containerDepoimentos');
        if (!container) return;

        container.innerHTML = '';

        // Aplicar filtros
        const filtroCurso = document.getElementById('filtroCurso')?.value;
        const filtroAvaliacao = document.getElementById('filtroAvaliacao')?.value;
        
        let depoimentosFiltrados = [...depoimentos];
        
        if (filtroCurso) {
            depoimentosFiltrados = depoimentosFiltrados.filter(d => d.curso_id == filtroCurso);
        }
        
        if (filtroAvaliacao) {
            const aval = parseInt(filtroAvaliacao);
            depoimentosFiltrados = depoimentosFiltrados.filter(d => Math.floor(d.avaliacao) === aval);
        }

        depoimentosFiltrados.forEach(dep => {
            const curso = cursos.find(c => c.id === dep.curso_id);
            
            const linha = document.createElement('tr');
            
            // Estrelas
            let estrelasHtml = '';
            const avaliacaoInteira = Math.floor(dep.avaliacao);
            const temMeia = dep.avaliacao % 1 !== 0;
            
            for (let i = 1; i <= 5; i++) {
                if (i <= avaliacaoInteira) {
                    estrelasHtml += '<i class="fas fa-star"></i>';
                } else if (i === avaliacaoInteira + 1 && temMeia) {
                    estrelasHtml += '<i class="fas fa-star-half-alt"></i>';
                } else {
                    estrelasHtml += '<i class="far fa-star"></i>';
                }
            }

            linha.innerHTML = `
                <td>
                    ${dep.foto ? 
                        `<img src="${dep.foto}" class="avatar-pequeno">` : 
                        `<div class="avatar-placeholder"><i class="fas fa-user"></i></div>`
                    }
                </td>
                <td><strong>${dep.nome}</strong></td>
                <td>${curso ? curso.nome : 'N/A'} <br><small style="color: #666;">Turma ${dep.turma}</small></td>
                <td>${dep.empresa}</td>
                <td><div class="estrelas">${estrelasHtml}</div> <small>${dep.avaliacao.toFixed(1)}</small></td>
                <td>${dep.destaque ? '<i class="fas fa-star" style="color: #f6ad55;" title="Em destaque"></i>' : '-'}</td>
                <td>
                    <button class="btn-icone" onclick="editarDepoimento(${dep.id})" title="Editar"><i class="fas fa-edit"></i></button>
                    <button class="btn-icone" onclick="visualizarDepoimento(${dep.id})" title="Visualizar"><i class="fas fa-eye"></i></button>
                    <button class="btn-icone vermelho" onclick="eliminarDepoimento(${dep.id})" title="Eliminar"><i class="fas fa-trash"></i></button>
                </td>
            `;
            
            container.appendChild(linha);
        });

        atualizarEstatisticas();
    }

    function atualizarSelectCursos() {
        const select = document.getElementById('campoCursoId');
        const filtroSelect = document.getElementById('filtroCurso');
        
        if (select) {
            select.innerHTML = '<option value="">Selecione...</option>';
            cursos.forEach(curso => {
                select.innerHTML += `<option value="${curso.id}">${curso.nome}</option>`;
            });
        }

        if (filtroSelect) {
            filtroSelect.innerHTML = '<option value="">Todos os Cursos</option>';
            cursos.forEach(curso => {
                filtroSelect.innerHTML += `<option value="${curso.id}">${curso.nome}</option>`;
            });
        }
    }

    function atualizarEstatisticas() {
        const total = depoimentos.length;
        const media = total > 0 ? (depoimentos.reduce((acc, d) => acc + d.avaliacao, 0) / total).toFixed(1) : '0.0';
        const totalAlumni = [...new Set(depoimentos.map(d => d.nome))].length;
        const empresas = [...new Set(depoimentos.map(d => d.empresa))].length;

        document.getElementById('estatisticaTotal').textContent = total;
        document.getElementById('estatisticaMedia').textContent = media;
        document.getElementById('estatisticaAlumni').textContent = totalAlumni;
        document.getElementById('estatisticaEmpresas').textContent = empresas;
    }

    // ============================================
    // FUNÇÕES DO MODAL
    // ============================================

    function abrirModal(depoimentoId = null) {
        const modal = document.getElementById('modalDepoimento');
        const formulario = document.getElementById('formularioDepoimento');
        const titulo = document.getElementById('modalTitulo');
        const subtitulo = document.getElementById('modalSubtitulo');
        
        formulario.reset();
        removerFoto();
        
        // Reset estrelas
        const estrelas = document.querySelectorAll('.estrelas-avaliacao i');
        estrelas.forEach((estrela, index) => {
            estrela.className = 'fas fa-star ativa';
        });
        document.getElementById('campoAvaliacao').value = 5;
        document.getElementById('textoAvaliacao').textContent = 'Excelente (5 estrelas)';
        
        if (depoimentoId) {
            const dep = depoimentos.find(d => d.id === depoimentoId);
            if (dep) {
                titulo.innerHTML = 'Editar Depoimento';
                subtitulo.innerHTML = 'Altere os dados do depoimento';
                document.getElementById('depoimentoId').value = dep.id;
                document.getElementById('campoNome').value = dep.nome;
                document.getElementById('campoCursoId').value = dep.curso_id;
                document.getElementById('campoTurma').value = dep.turma;
                document.getElementById('campoEmpresa').value = dep.empresa;
                document.getElementById('campoTexto').value = dep.texto;
                document.getElementById('campoDestaque').checked = dep.destaque;
                
                // Marcar estrelas
                const avaliacao = dep.avaliacao;
                document.getElementById('campoAvaliacao').value = avaliacao;
                atualizarEstrelas(avaliacao);
            }
        } else {
            titulo.innerHTML = 'Novo Depoimento';
            subtitulo.innerHTML = 'Preencha os dados do depoimento';
            document.getElementById('depoimentoId').value = '';
        }
        
        modal.classList.add('ativo');
        document.body.style.overflow = 'hidden';
    }

    function fecharModal() {
        document.getElementById('modalDepoimento').classList.remove('ativo');
        document.body.style.overflow = '';
    }

    // ============================================
    // ESTRELAS (RATING)
    // ============================================
    function configurarEstrelas() {
        const estrelas = document.querySelectorAll('.estrelas-avaliacao i');
        const input = document.getElementById('campoAvaliacao');
        const texto = document.getElementById('textoAvaliacao');
        
        const textosAvaliacao = [
            'Péssimo (1 estrela)',
            'Ruim (2 estrelas)',
            'Regular (3 estrelas)',
            'Bom (4 estrelas)',
            'Excelente (5 estrelas)'
        ];
        
        estrelas.forEach(estrela => {
            estrela.addEventListener('mouseenter', function() {
                const valor = parseInt(this.dataset.valor);
                estrelas.forEach((s, index) => {
                    if (index < valor) {
                        s.className = 'fas fa-star ativa';
                    } else {
                        s.className = 'far fa-star';
                    }
                });
            });

            estrela.addEventListener('mouseleave', function() {
                const valorAtual = parseFloat(input.value);
                atualizarEstrelas(valorAtual);
            });

            estrela.addEventListener('click', function() {
                const valor = parseInt(this.dataset.valor);
                input.value = valor;
                texto.textContent = textosAvaliacao[valor - 1];
                atualizarEstrelas(valor);
            });
        });
    }

    function atualizarEstrelas(valor) {
        const estrelas = document.querySelectorAll('.estrelas-avaliacao i');
        const texto = document.getElementById('textoAvaliacao');
        
        const valorInteiro = Math.floor(valor);
        const temMeia = valor % 1 !== 0;
        
        estrelas.forEach((estrela, index) => {
            if (index < valorInteiro) {
                estrela.className = 'fas fa-star ativa';
            } else if (index === valorInteiro && temMeia) {
                estrela.className = 'fas fa-star-half-alt ativa';
            } else {
                estrela.className = 'far fa-star';
            }
        });
        
        const textos = ['Péssimo', 'Ruim', 'Regular', 'Bom', 'Excelente'];
        const indice = Math.min(Math.floor(valor) - 1, 4);
        if (indice >= 0) {
            texto.textContent = `${textos[indice]} (${valor} estrela${valor !== 1 ? 's' : ''})`;
        }
    }

    // ============================================
    // UPLOAD DE FOTO
    // ============================================
    document.getElementById('inputFoto')?.addEventListener('change', function(e) {
        const arquivo = e.target.files[0];
        if (arquivo) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('miniaturaFoto').src = e.target.result;
                document.getElementById('previewFoto').classList.add('ativo');
            };
            reader.readAsDataURL(arquivo);
        }
    });

    function removerFoto() {
        document.getElementById('inputFoto').value = '';
        document.getElementById('previewFoto').classList.remove('ativo');
    }

    // ============================================
    // CRUD OPERATIONS
    // ============================================

    function salvarDepoimento(event) {
        event.preventDefault();
        
        const id = document.getElementById('depoimentoId').value;
        const nome = document.getElementById('campoNome').value;
        const curso_id = parseInt(document.getElementById('campoCursoId').value);
        const turma = document.getElementById('campoTurma').value;
        const empresa = document.getElementById('campoEmpresa').value;
        const avaliacao = parseFloat(document.getElementById('campoAvaliacao').value);
        const texto = document.getElementById('campoTexto').value;
        const destaque = document.getElementById('campoDestaque').checked;
        
        if (!curso_id) {
            alert('Selecione um curso!');
            return;
        }
        
        if (id) {
            // Editar
            const index = depoimentos.findIndex(d => d.id == id);
            if (index !== -1) {
                depoimentos[index] = { 
                    ...depoimentos[index], 
                    nome, 
                    curso_id, 
                    turma, 
                    empresa, 
                    avaliacao, 
                    texto, 
                    destaque 
                };
            }
            mostrarNotificacao('Depoimento atualizado com sucesso!', 'sucesso');
        } else {
            // Criar novo
            const novoDep = {
                id: depoimentos.length + 1,
                nome,
                curso_id,
                turma,
                empresa,
                avaliacao,
                texto,
                foto: null,
                destaque
            };
            depoimentos.push(novoDep);
            mostrarNotificacao('Depoimento criado com sucesso!', 'sucesso');
        }
        
        renderizarDepoimentos();
        fecharModal();
    }

    function editarDepoimento(id) {
        abrirModal(id);
    }

    function visualizarDepoimento(id) {
        const dep = depoimentos.find(d => d.id === id);
        if (dep) {
            const curso = cursos.find(c => c.id === dep.curso_id)?.nome || 'N/A';
            alert(`
                👤 ${dep.nome}
                🎓 ${curso} (Turma ${dep.turma})
                🏢 ${dep.empresa}
                ⭐ Avaliação: ${dep.avaliacao}
                
                📝 Depoimento:
                ${dep.texto}
            `);
        }
    }

    function eliminarDepoimento(id) {
        if (confirm('Tem certeza que deseja eliminar este depoimento?')) {
            depoimentos = depoimentos.filter(d => d.id !== id);
            renderizarDepoimentos();
            mostrarNotificacao('Depoimento eliminado com sucesso!', 'sucesso');
        }
    }

    function mostrarNotificacao(mensagem, tipo) {
        const notif = document.createElement('div');
        const corFundo = tipo === 'sucesso' ? '#28a745' : tipo === 'erro' ? '#dc3545' : '#17a2b8';
        
        notif.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 28px;
            background: linear-gradient(135deg, ${corFundo}, ${corFundo}dd);
            color: #fff;
            border-radius: 12px;
            box-shadow: 0 8px 25px ${corFundo}66;
            z-index: 99999;
            font-weight: 600;
            font-size: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease;
        `;
        
        const icone = tipo === 'sucesso' ? 'fa-check-circle' : tipo === 'erro' ? 'fa-exclamation-circle' : 'fa-info-circle';
        notif.innerHTML = `<i class="fas ${icone}"></i> ${mensagem}`;
        
        document.body.appendChild(notif);
        
        setTimeout(() => {
            notif.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notif.remove(), 300);
        }, 2500);
    }

    // Adicionar animação de saída
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    // ============================================
    // FILTROS
    // ============================================
    document.getElementById('filtroCurso')?.addEventListener('change', renderizarDepoimentos);
    document.getElementById('filtroAvaliacao')?.addEventListener('change', renderizarDepoimentos);

    // ============================================
    // INICIALIZAÇÃO
    // ============================================
    document.addEventListener('DOMContentLoaded', function() {
        atualizarSelectCursos();
        renderizarDepoimentos();
        configurarEstrelas();
        
        document.getElementById('btnNovoDepoimento').addEventListener('click', () => abrirModal());
        document.getElementById('formularioDepoimento').addEventListener('submit', salvarDepoimento);
        
        // Fechar modal clicando fora
        document.getElementById('modalDepoimento').addEventListener('click', function(e) {
            if (e.target === this) fecharModal();
        });
        
        // Fechar com ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && document.getElementById('modalDepoimento').classList.contains('ativo')) {
                fecharModal();
            }
        });
        
        console.log('Página de Depoimentos carregada!');
    });