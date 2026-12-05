let categoriaAtiva = "todos";
const cardsContainer = document.getElementById("cardsContainer");
const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("resultsCount");

function normalizarTexto(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function renderizarCards() {
    const termo = normalizarTexto(searchInput.value.trim());
    cardsContainer.innerHTML = "";

    const filtrados = baseDeDados.filter(function(item) {
        const matchCat = categoriaAtiva === "todos" || item.categoria === categoriaAtiva;
        const textosPassos = item.passos.map(function(p) { return p.texto; }).join(" ");
        const textoProblema = item.problema ? item.problema.descricao : "";
        const textoCompleto = normalizarTexto(item.titulo + " " + item.palavrasChave + " " + textoProblema + " " + textosPassos);
        const matchTexto = termo === "" || textoCompleto.includes(termo);
        return matchCat && matchTexto;
    });

    resultsCount.textContent = filtrados.length + (filtrados.length === 1 ? " resultado encontrado" : " resultados encontrados");

    if (filtrados.length === 0) {
        const emptyBox = document.createElement("article");
        emptyBox.className = "no-results";
        emptyBox.innerHTML = "<h3>Nenhum resultado encontrado</h3><p>Tenta pesquisar por outras palavras como <b>eletrolito</b>, <b>grua</b>, <b>dureza</b> ou <b>manual</b>.</p>";
        cardsContainer.appendChild(emptyBox);
        return;
    }

    filtrados.forEach(function(item) {
        const card = document.createElement("article");
        card.className = "error-card";

        const header = document.createElement("header");
        header.className = "card-header";
        header.innerHTML = "<h2 class='card-title'>" + item.titulo + "</h2><span class='card-tag'>" + item.categoria + "</span>";
        card.appendChild(header);

        if (item.problema) {
            const probBanner = document.createElement("section");
            probBanner.className = "problem-banner";

            const probInfo = document.createElement("div");
            probInfo.className = "problem-banner-info";
            probInfo.innerHTML = "<span class='problem-banner-label'>🔍 Identificação do Problema</span><p>" + item.problema.descricao + "</p>";
            probBanner.appendChild(probInfo);

            if (item.problema.imagem) {
                const probImg = document.createElement("img");
                probImg.src = item.problema.imagem;
                probImg.className = "problem-img";
                probImg.alt = "Aspeto do problema na máquina";
                probImg.onclick = function() { abrirModal(item.problema.imagem); };
                probBanner.appendChild(probImg);
            }

            card.appendChild(probBanner);
        }

        const stepsContainer = document.createElement("section");
        stepsContainer.className = "steps-container";

        item.passos.forEach(function(passo) {
            const stepItem = document.createElement("article");
            stepItem.className = "step-item";

            const p = document.createElement("p");
            p.innerHTML = passo.texto;
            stepItem.appendChild(p);

            if (passo.imagens && passo.imagens.length > 0) {
                const imgRow = document.createElement("section");
                imgRow.className = "images-row";

                passo.imagens.forEach(function(src) {
                    const img = document.createElement("img");
                    img.src = src;
                    img.className = "img-thumb";
                    img.alt = "Imagem de apoio";
                    img.onclick = function() { abrirModal(src); };
                    imgRow.appendChild(img);
                });

                stepItem.appendChild(imgRow);
            }

            stepsContainer.appendChild(stepItem);
        });

        if (item.conclusao) {
            const concl = document.createElement("p");
            concl.className = "highlight-box";
            concl.textContent = item.conclusao;
            stepsContainer.appendChild(concl);
        }

        card.appendChild(stepsContainer);
        cardsContainer.appendChild(card);
    });
}

document.querySelectorAll(".filter-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        document.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
        btn.classList.add("active");
        categoriaAtiva = btn.dataset.cat;
        renderizarCards();
    });
});

searchInput.addEventListener("input", renderizarCards);

function filtrarPorTexto(texto) {
    categoriaAtiva = "todos";
    document.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
    document.querySelector("[data-cat='todos']").classList.add("active");
    searchInput.value = texto;
    renderizarCards();
    searchInput.scrollIntoView({ behavior: "smooth" });
}

function abrirModal(src) {
    document.getElementById("imageModal").style.display = "flex";
    document.getElementById("modalImg").src = src;
}

function fecharModal() {
    document.getElementById("imageModal").style.display = "none";
}

renderizarCards();

