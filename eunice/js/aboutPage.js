// ---------- About: acordeão ----------
function iniciarAcordeao() {
    var itens = document.querySelectorAll(".acordeao-item");
    for (var i = 0; i < itens.length; i++) {
        itens[i].querySelector("button").addEventListener("click", function () {
            var item = this.parentNode;
            var estavaAberto = item.classList.contains("aberto");
            for (var j = 0; j < itens.length; j++) {
                itens[j].classList.remove("aberto");
                itens[j].querySelector("button").setAttribute("aria-expanded", "false");
                itens[j].querySelector("span").textContent = "+";
            }
            if (!estavaAberto) {
                item.classList.add("aberto");
                this.setAttribute("aria-expanded", "true");
                this.querySelector("span").textContent = "−";
            }
        });
    }
}

iniciarAcordeao();

