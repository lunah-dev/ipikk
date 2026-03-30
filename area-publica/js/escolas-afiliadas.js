document.addEventListener("DOMContentLoaded", function() {
    // Seleciona todos os itens da escola
    const items = document.querySelectorAll(".escola_afiliada-item");

    items.forEach(item => {
        const header = item.querySelector(".escola_afiliada-cabecalho");
        const content = item.querySelector(".escola_afiliada-conteudo");

        header.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            // 1. FECHAR TODOS OS OUTROS
            // Se quiser permitir múltiplos abertos, remova este bloco "items.forEach".
            items.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains("active")) {
                    otherItem.classList.remove("active");
                    const otherContent = otherItem.querySelector(".escola_afiliada-conteudo");
                    otherContent.style.maxHeight = null; // Reseta altura
                }
            });

            // 2. ALTERNAR O ITEM CLICADO
            if (isOpen) {
                // Se já estava aberto, fecha
                item.classList.remove("active");
                content.style.maxHeight = null; 
            } else {
                // Se estava fechado, abre
                item.classList.add("active");
                
                // CÁLCULO DINÂMICO DA ALTURA:
                //scrollHeight pega a altura total do conteúdo interno.
                // Somamos 50px aproximados para cobrir os paddings top/bottom definidos no CSS.
                content.style.maxHeight = content.scrollHeight + 50 + "px";
            }
        });
    });
});