
//DADOS DE CARDS PARA A PÁGINA ACTIVITIES

// Dados da Página Activities

var categorias = ["All", "Sports", "Culture", "Community", "Sustainability", "Games"];

var atividades = [
    { 
        id: "international-summer-school", 
        titulo: "International Summer School", 
        descricao: "Two weeks of hands-on workshops focused on sustainable energy and design.", 
        categoria: "Culture", 
        data: "12–24 July 2026", 
        local: "Porto", 
        anfitriao: "University of Porto", 
        imagem: "assets/atividade-01.jpg", 
        alt: "Students working together in a workshop" 
    },
    
    { 
        id: "sunrise-running-club", 
        titulo: "Sunrise Running Club", 
        descricao: "Start the day with an easy-paced community run along the river.", 
        categoria: "Sports", 
        data: "12–24 July 2026", 
        local: "Porto", 
        anfitriao: "EUNICE Sports", 
        imagem: "assets/atividade-02.jpg", 
        alt: "Group of runners in a park" 
    },

    { 
        id: "stories-in-motion", 
        titulo: "Stories in Motion", 
        descricao: "Explore local stories through movement, music, and creative expression.", 
        categoria: "Culture", 
        data: "18 June 2026", 
        local: "Cottbus", 
        anfitriao: "BTU", 
        imagem: "assets/atividade-03.jpg", 
        alt: "Dancers in colourful costumes" 
    },

    { 
        id: "neighbourhood-picnic", 
        titulo: "Neighbourhood Picnic", 
        descricao: "Bring something to share and spend a relaxed afternoon together.", 
        categoria: "Community", 
        data: "30 May 2026", 
        local: "Poznań", 
        anfitriao: "PUT", 
        imagem: "assets/atividade-04.jpg", 
        alt: "People dancing around a maypole" 
    },

    { 
        id: "balance-and-breathe", 
        titulo: "Balance & Breathe", 
        descricao: "A friendly outdoor session focused on mobility, balance, and breath.", 
        categoria: "Sustainability", 
        data: "14 May 2026", 
        local: "Vaasa", 
        anfitriao: "UVA", 
        imagem: "assets/atividade-05.jpg", 
        alt: "Outdoor mobility session" 
    },

    { 
        id: "croquet-on-the-lawn", 
        titulo: "Croquet on the Lawn", 
        descricao: "Learn the basics, form a team, and enjoy a classic garden game.", 
        categoria: "Games", 
        data: "27 April 2026", 
        local: "Porto", 
        anfitriao: "University of Porto", 
        imagem: "assets/atividade-06.jpg",
        alt: "People playing croquet" 
    },

    { 
        id: "community-frisbee", 
        titulo: "Community Frisbee", 
        descricao: "A social, no-pressure match open to every level.", 
        categoria: "Sports", 
        data: "20 April 2026", 
        local: "Mons", 
        anfitriao: "UMONS", 
        imagem: "assets/atividade-07.jpg", 
        alt: "Frisbee match" 
    },

    { 
        id: "open-air-cinema", 
        titulo: "Open-Air Cinema",
        descricao: "Settle in under the evening sky for a shared film night.", 
        categoria: "Community", 
        data: "10 April 2026", 
        local: "Split", 
        anfitriao: "UNIST", 
        imagem: "assets/atividade-08.jpg", 
        alt: "Open-air cinema at night" 
    },

    { 
        id: "board-game-night", 
        titulo: "Board Game Night", 
        descricao: "Meet new people over classic and modern board games.", 
        categoria: "Games", 
        data: "2 April 2026", 
        local: "Cartagena", 
        anfitriao: "UPCT", 
        imagem: "assets/atividade-09.jpg", 
        alt: "Board games on a table" 
    },

    { 
        id: "yoga-in-the-park", 
        titulo: "Yoga in the Park", 
        descricao: "Gentle morning yoga for all levels, mats provided.", 
        categoria: "Sustainability", 
        data: "25 March 2026", 
        local: "Porto", 
        anfitriao: "EUNICE Sports", 
        imagem: "assets/atividade-10.jpg", 
        alt: "Yoga session outdoors" 
    },

    { 
        id: "street-food-festival", 
        titulo: "Street Food Festival", 
        descricao: "Taste dishes from every EUNICE country in one afternoon.", 
        categoria: "Community", 
        data: "15 March 2026", 
        local: "Cottbus", 
        anfitriao: "BTU", 
        imagem: "assets/atividade-11.jpg", 
        alt: "Food stalls" 
    },

    { 
        id: "football-tournament", 
        titulo: "Football Tournament", 
        descricao: "Mixed international teams compete in a friendly tournament.", 
        categoria: "Sports", 
        data: "1 March 2026", 
        local: "Poznań", 
        anfitriao: "PUT", 
        imagem: "assets/atividade-12.jpg", 
        alt: "Football match"
    },

    { 
        id: "photo-walk", 
        titulo: "Photo Walk", 
        descricao: "Capture the city through the lens with fellow students.", 
        categoria: "Culture", 
        data: "20 February 2026", 
        local: "Split", 
        anfitriao: "UNIST", 
        imagem: "assets/atividade-13.jpg", 
        alt: "Students taking photos" 
    },

    { 
        id: "chess-open", 
        titulo: "Chess Open", 
        descricao: "A relaxed chess tournament for beginners and experts.", 
        categoria: "Games", 
        data: "10 February 2026", 
        local: "Mons", 
        anfitriao: "UMONS", 
        imagem: "assets/atividade-14.jpg", 
        alt: "Chess boards" 
    },

    {
        id: "campus-orienteering", 
        titulo: "Campus Orienteering", 
        descricao: "Find the checkpoints around campus in the fastest time.", 
        categoria: "Sustainability", 
        data: "28 January 2026", 
        local: "Vaasa", 
        anfitriao: "UVA", 
        imagem: "assets/atividade-15.jpg", 
        alt: "Orienteering map" 
    },

    { 
        id: "winter-lights-party", 
        titulo: "Winter Lights Party", 
        descricao: "Celebrate the season with music, lights and hot drinks.", 
        categoria: "Community", 
        data: "15 January 2026", 
        local: "Cartagena", 
        anfitriao: "UPCT", 
        imagem: "assets/atividade-16.jpg", 
        alt: "Winter lights" 
    }    
];





// ---------- Activities: filtros (roda interativa + pílulas) e lista ----------
var categoriaAtual = null;
var categoriasRoda = ["Sports", "Culture", "Community", "Sustainability", "Games"];
var coresRoda = { "Culture": "#88AEFF", "Community": "#C897F4", "Sports": "#FF8379", "Sustainability": "#71C966", "Games": "#E2C069" };
var rotacao = -90;
var temporizador = null;
var iconeTag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>';

function ponto(angulo, raio) {
    var rad = (angulo - 90) * Math.PI / 180;
    return { x: raio * Math.cos(rad), y: raio * Math.sin(rad) };
}

function caminhoSetor(i) {
    var ini = i * 72 - 36, fim = i * 72 + 36, raio = 180;
    var a = ponto(ini, raio - 10), b = ponto(ini, raio), c = ponto(ini + 3, raio);
    var d = ponto(fim - 3, raio), e = ponto(fim, raio), f = ponto(fim, raio - 10);
    return "M 0 0 L " + a.x + " " + a.y + " Q " + b.x + " " + b.y + " " + c.x + " " + c.y +
           " A " + raio + " " + raio + " 0 0 1 " + d.x + " " + d.y +
           " Q " + e.x + " " + e.y + " " + f.x + " " + f.y + " Z";
}

function desenharRoda() {
    var html = '<svg viewBox="-200 -200 400 400" role="group" aria-label="Activity categories"><g id="roda-rotacao" class="rotacao">';
    for (var i = 0; i < categoriasRoda.length; i++) {
        var cat = categoriasRoda[i];
        var p = ponto(i * 72, 117);
        var texto = (cat === "Sustainability")
            ? '<tspan x="' + p.x + '" dy="-0.45em">Sustainability</tspan><tspan x="' + p.x + '" dy="1.15em"></tspan>'
            : cat;
        html += '<g data-cat="' + cat + '" role="button" tabindex="0" aria-label="' + cat + '">' +
                '<path d="' + caminhoSetor(i) + '" fill="' + coresRoda[cat] + '" stroke="#f4f2ed" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' +
                '<text class="rotulo" x="' + p.x + '" y="' + p.y + '" text-anchor="middle" dominant-baseline="middle" style="transform-origin: ' + p.x + 'px ' + p.y + 'px">' + texto + '</text></g>';
    }
    html += '</g><g data-cat="All" role="button" tabindex="0" aria-label="Show all activities"><circle cx="0" cy="0" r="45" fill="#ffffff"/>' +
            '<text class="todos" x="0" y="0" text-anchor="middle" dominant-baseline="middle">All</text></g></svg>';
    document.getElementById("roda").innerHTML = html;
    aplicarRotacao();
}

function aplicarRotacao() {
    document.getElementById("roda-rotacao").style.transform = "rotate(" + rotacao + "deg)";
    var rotulos = document.querySelectorAll("#roda .rotulo");
    for (var i = 0; i < rotulos.length; i++) {
        rotulos[i].style.transform = "rotate(" + (-rotacao) + "deg)";
    }
}

function posicionarRoda() {
    var corpo = document.getElementById("activities-body").getBoundingClientRect().top;
    var rodape = document.getElementById("footer").getBoundingClientRect().top;
    var preferido = (window.innerHeight - 416) / 2;
    var minimo = Math.max(96, corpo + 24);
    var maximo = rodape - 416 - 24;
    document.getElementById("roda").style.top = Math.min(Math.max(preferido, minimo), maximo) + "px";
}

function aplicarCategoria(cat, veioDaRoda) {
    categoriaAtual = cat;
    if (cat !== null && !veioDaRoda) {
        rotacao = -90 - categoriasRoda.indexOf(cat) * 72;
        aplicarRotacao();
    }
    mostrarAtividades();
    posicionarRoda();
}

function iniciarRoda() {
    var roda = document.getElementById("roda");
    desenharRoda();
    roda.addEventListener("click", function (ev) {
        var g = ev.target.closest("[data-cat]");
        if (g) { var c = g.getAttribute("data-cat"); aplicarCategoria(c === "All" ? null : c, false); }
    });
    roda.addEventListener("keydown", function (ev) {
        var g = ev.target.closest("[data-cat]");
        if (g && (ev.key === "Enter" || ev.key === " ")) {
            ev.preventDefault();
            var c = g.getAttribute("data-cat");
            aplicarCategoria(c === "All" ? null : c, false);
        }
    });
    // girar a roda com o scroll do rato
    roda.addEventListener("wheel", function (ev) {
        ev.preventDefault();
        var multiplicador = (ev.deltaMode === 1) ? 16 : (ev.deltaMode === 2 ? window.innerHeight : 1);
        rotacao += ev.deltaY * multiplicador * 0.16;
        roda.classList.add("a-rodar");
        aplicarRotacao();
        var indice = ((Math.round((-90 - rotacao) / 72) % 5) + 5) % 5;
        if (categoriasRoda[indice] !== categoriaAtual) { aplicarCategoria(categoriasRoda[indice], true); }
        clearTimeout(temporizador);
        temporizador = setTimeout(function () { roda.classList.remove("a-rodar"); }, 140);
    }, { passive: false });
    window.addEventListener("scroll", posicionarRoda);
    window.addEventListener("resize", posicionarRoda);
}

function mostrarAtividades() {
    var lista = [];
    for (var i = 0; i < atividades.length; i++) {
        if (categoriaAtual === null || atividades[i].categoria === categoriaAtual) { lista.push(atividades[i]); }
    }
    var botoes = document.getElementById("pilulas").querySelectorAll("button");
    for (var b = 0; b < botoes.length; b++) {
        var sel = (categoriaAtual === null) ? (botoes[b].innerHTML === "All") : (botoes[b].innerHTML === categoriaAtual);
        botoes[b].className = sel ? "ativo" : "";
    }
    var fatias = document.querySelectorAll("#roda g[data-cat]");
    for (var k = 0; k < fatias.length; k++) {
        var c = fatias[k].getAttribute("data-cat");
        var ativa = (c === categoriaAtual);
        fatias[k].style.opacity = (c !== "All" && categoriaAtual !== null && !ativa) ? 0.4 : 1;
        fatias[k].setAttribute("aria-pressed", c === "All" ? categoriaAtual === null : ativa);
    }
    var texto = "<p>" + (categoriaAtual ? "<strong>" + categoriaAtual + "</strong> · " : "") + "<strong>" + lista.length + "</strong> " + (lista.length === 1 ? "activity" : "activities") + "</p>";
    if (categoriaAtual) { texto += '<button type="button" id="limpar">Clear filter</button>'; }
    document.getElementById("contagem").innerHTML = texto;
    if (categoriaAtual) {
        document.getElementById("limpar").addEventListener("click", function () { aplicarCategoria(null, false); });
    }
    var html = "";
    for (var j = 0; j < lista.length; j++) {
        var a = lista[j];
        html += '<a class="cartao-atividade" href="activity.html#' + a.id + '" aria-label="View activity: ' + a.titulo + '"><div class="dentro">' +
            '<div class="texto"><h3>' + a.titulo + '</h3><p>' + a.descricao + '</p>' +
            '<span class="tag">' + iconeTag + a.categoria + '</span><strong>' + a.data + '</strong></div>' +
            '<div class="foto"><img src="' + a.imagem + '" alt="' + a.alt + '" loading="lazy"></div></div></a>';
    }
    var caixa = document.getElementById("lista-atividades");
    if (lista.length > 0) {
        caixa.className = "lista-atividades";
        caixa.innerHTML = html;
    } else {
        caixa.className = "";
        caixa.innerHTML = '<div class="sem-resultados"><p>No activities found.</p><span>Try another category.</span></div>';
    }
}

function iniciarFiltros() {
    var caixa = document.getElementById("pilulas");
    for (var i = 0; i < categorias.length; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.innerHTML = categorias[i];
        b.addEventListener("click", function () {
            aplicarCategoria(this.innerHTML === "All" ? null : this.innerHTML, false);
        });
        caixa.appendChild(b);
    }
    iniciarRoda();
    // a pesquisa do header liga para activities.html?category=Sports
    var m = window.location.search.match(/category=([^&]+)/);
    var inicial = m ? decodeURIComponent(m[1]) : null;
    aplicarCategoria(categoriasRoda.indexOf(inicial) !== -1 ? inicial : null, false);
}


// ---------- Detalhe de uma atividade (activity.html#id) ----------
var detalheImgs = "assets/detalhe/";
var galeriaSummer = [
    { src: "964cc.png", alt: "Students collaborating around a table with laptops and notebooks", legenda: "Main Event" },
    { src: "40d41.png", alt: "Students attending a presentation in a university lecture room" },
    { src: "33558.png", alt: "Students developing a project together in a laboratory" },
    { src: "bea6c.png", alt: "International students celebrating together on campus" },
    { src: "a4e82.png", alt: "Summer School participants gathered outdoors" },
    { src: "373ca.png", alt: "A student team working together in a university library" },
    { src: "61978.png", alt: "Université Polytechnique Hauts-de-France campus building" }
];
var relacionadasSummer = ["5b768.png", "215cc.png", "599cd.png"];

function mostrarDetalhe() {
    var id = window.location.hash.substring(1);
    var pos = -1;
    for (var i = 0; i < atividades.length; i++) {
        if (atividades[i].id === id) { pos = i; }
    }
    if (pos === -1) { window.location.replace("activities.html"); return; }
    var a = atividades[pos];
    var summer = (a.id === "international-summer-school-2026");
    var n = atividades.length;

    document.title = a.titulo + " | EUNICE";
    document.getElementById("titulo").innerHTML = a.titulo;
    document.getElementById("migalha").innerHTML = a.titulo;
    document.getElementById("meta").innerHTML =
        '<span><img src="' + detalheImgs + '875e5.svg" alt="">' + a.data + '</span>' +
        '<span><img src="' + detalheImgs + '7577d.svg" alt="">' + a.local + '</span>' +
        '<span class="organizado"><img src="' + detalheImgs + '38765.svg" alt=""><span>Organized by</span><span>' + a.anfitriao + '</span></span>' +
        '<span class="etiqueta">' + a.categoria + '</span>';

    var galeria = "";
    for (var g = 0; g < 7; g++) {
        var src, alt, legenda;
        if (summer) {
            src = detalheImgs + galeriaSummer[g].src; alt = galeriaSummer[g].alt; legenda = galeriaSummer[g].legenda;
        } else {
            var outra = atividades[(pos + g) % n];
            src = outra.imagem; alt = outra.alt; legenda = (g === 0) ? "Main Event" : "";
        }
        galeria += '<figure><img src="' + src + '" alt="' + alt + '">' + (legenda ? '<figcaption>' + legenda + '</figcaption>' : '') + '</figure>';
    }
    document.getElementById("galeria").innerHTML = galeria;

    var intro = summer ? textoSummerSchool[0] : a.anfitriao + " welcomed the EUNICE community to " + a.titulo + " in " + a.local + ". " + a.descricao;
    var segundo = summer ? textoSummerSchool[1] : a.destaque + " The programme created space for participants from across the alliance to exchange ideas, build new connections, and learn from the local community.";
    document.getElementById("intro").innerHTML = "<p>" + intro + "</p><p>" + segundo + "</p>";

    var rel = "";
    for (var r = 1; r <= 3; r++) {
        var o = atividades[(pos + r) % n];
        var imagem = summer ? detalheImgs + relacionadasSummer[r - 1] : o.imagem;
        rel += '<a class="cartao-rel" href="activity.html#' + o.id + '" aria-label="View activity: ' + o.titulo + '"><div class="topo-img"><img src="' + imagem + '" alt="' + o.alt + '"></div>' +
            '<div class="corpo"><span class="cat">' + o.categoria + '</span><h3>' + o.titulo + '</h3><p>' + o.descricao + '</p>' +
            '<span class="ver">View activity <img src="' + detalheImgs + '1596f.svg" alt=""></span><span class="data">' + o.data + '</span></div></a>';
    }
    document.getElementById("relacionadas").innerHTML = rel;
    window.scrollTo(0, 0);
}
