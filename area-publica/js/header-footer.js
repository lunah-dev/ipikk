// ===== CABEÇALHO COM SCROLL =====
const cabecalho = document.getElementById('cabecalho');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        cabecalho.classList.add('rolado');
    } else {
        cabecalho.classList.remove('rolado');
    }
});

// ===== BOTÃO VOLTAR AO TOPO =====
const botaoTopo = document.getElementById('botaoTopo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        botaoTopo.style.display = 'flex';
    } else {
        botaoTopo.style.display = 'none';
    }
});

botaoTopo.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== BOTÃO WHATSAPP =====
const botaoWhatsapp = document.getElementById('botaoWhatsapp');

if (botaoWhatsapp) {
    botaoWhatsapp.addEventListener('click', () => {
        window.open('https://wa.me/244933096705', '_blank');
    });
}

// ===== SIDEBAR MOBILE =====
const botaoMenu = document.getElementById('botaoMenu');
const sidebar = document.getElementById('sidebarMobile');
const overlay = document.getElementById('overlaySidebar');
const fecharSidebar = document.getElementById('fecharSidebar');

function abrirSidebar() {
    sidebar.classList.add('aberto');
    overlay.classList.add('visivel');
    document.body.style.overflow = 'hidden';
    botaoMenu.classList.add('ativo');
}

function fecharSidebarFn() {
    sidebar.classList.remove('aberto');
    overlay.classList.remove('visivel');
    document.body.style.overflow = '';
    botaoMenu.classList.remove('ativo');
}

if (botaoMenu && sidebar && overlay && fecharSidebar) {
    botaoMenu.addEventListener('click', () => {
        if (sidebar.classList.contains('aberto')) {
            fecharSidebarFn();
        } else {
            abrirSidebar();
        }
    });

    fecharSidebar.addEventListener('click', fecharSidebarFn);
    overlay.addEventListener('click', fecharSidebarFn);

    // Fechar sidebar ao clicar em qualquer link
    sidebar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', fecharSidebarFn);
    });
}

// ===== SUBMENUS DO SIDEBAR MOBILE (Nível 1) =====
document.querySelectorAll('.sidebar-link[data-submenu]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const submenuId = this.getAttribute('data-submenu');
        const submenu = document.getElementById('sub-' + submenuId);
        
        if (submenu) {
            // Fecha outros submenus no mesmo nível
            const parentItem = this.closest('.sidebar-item, .sidebar-sub-item');
            if (parentItem) {
                parentItem.querySelectorAll('.sidebar-submenu').forEach(menu => {
                    if (menu.id !== 'sub-' + submenuId) {
                        menu.classList.remove('aberto');
                    }
                });
            }
            
            submenu.classList.toggle('aberto');
        }
    });
});

// ===== SUBMENUS DE NÍVEL 2 E 3 (para itens dentro de submenus) =====
document.querySelectorAll('.sidebar-submenu .sidebar-link[data-submenu]').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const submenuId = this.getAttribute('data-submenu');
        const submenu = document.getElementById('sub-' + submenuId);
        
        if (submenu) {
            submenu.classList.toggle('aberto');
        }
    });
});

// ===== FUNÇÃO PARA TRADUÇÃO =====
const botaoTraducao = document.getElementById('botaoTraducao');

if (botaoTraducao) {
    botaoTraducao.addEventListener('click', () => {
        alert('Funcionalidade de tradução em desenvolvimento. Em breve estará disponível!');
    });
}

// ===== PREVENIR PROPAGAÇÃO DE CLICKS EM SUBMENUS =====
document.querySelectorAll('.conteudo-suspenso, .submenu-suspenso, .sidebar-submenu').forEach(menu => {
    menu.addEventListener('click', (e) => e.stopPropagation());
});

// ===== FECHAR SUBMENUS AO CLICAR FORA =====
document.addEventListener('click', () => {
    document.querySelectorAll('.conteudo-suspenso').forEach(menu => {
        // Não fecha automaticamente para manter UX consistente
    });
});

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    // Garantir que o botão topo comece invisível
    if (botaoTopo) {
        botaoTopo.style.display = 'none';
    }
});