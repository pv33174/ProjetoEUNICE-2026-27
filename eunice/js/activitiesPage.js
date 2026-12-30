// Dados da Página Activities

var categorias = ["All", "Sports", "Culture", "Community", "Sustainability", "Games"];

var atividades = [
    {
        id: "international-day-of-people-with-disabilities-2026",
        titulo: "International Day of People with Disabilities 2026",
        descricao: "This day was marked by three on-site events held at different EUNICE universities. They featured awareness-raising sessions and activities focused on disability, accessibility and inclusion. The initiative encouraged reflection and greater understanding of the challenges faced by people with disabilities, highlighting the importance of inclusive university communities.",
        categoria: "Community",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "December 2026",
        local: "Multiple campuses",
        anfitriao: "UPV, UMONS and UNICT",
        thumbnail: "assets/2026_dezembro_InternationalDayOfPeopleWithDisabilities1.jpg",
        alt: "International Day of People with Disabilities 2026"
    },

    {
        id: "eunice-x-next-festival-2026",
        titulo: "EUNICE x NEXT Festival 2026",
        descricao: "The EUNICE x NEXT Festival programme took place in Valenciennes, France, from 19 to 26 November 2026, as part of an international arts festival. Students engaged in performances, workshops, cultural activities and exchanges with professionals and students from across Europe. The programme promoted cultural discovery, creativity and intercultural exchange.",
        categoria: "Culture",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "19–26 November 2026",
        local: "Valenciennes",
        anfitriao: "UPHF",
        thumbnail: "assets/2026_novembro_NextFestival1.jpg",
        alt: "EUNICE x NEXT Festival 2026"
    },

    {
        id: "alliance-games-2026",
        titulo: "Alliance Games 2026",
        descricao: "The EUNICE Alliance Games 2026 brought together more than 100 students from the ten EUNICE universities in Santander, Spain. The four-day programme included sports competitions, cultural activities and social events. It promoted inclusion, respect, fair play and teamwork, while strengthening friendship and a sense of belonging.",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "October 2026",
        local: "Santander",
        anfitriao: "UC",
        thumbnail: "assets/2026_outubro_AllianceGames1.jpg",
        alt: "Alliance Games 2026"
    },

    {
        id: "world-food-day-2026",
        titulo: "World Food Day 2026",
        descricao: "The World Food Day initiative celebrated the diversity of food traditions by showcasing ingredients and dishes from different countries. Participants were encouraged to discover new flavours. The activity promoted cultural exchange and highlighted the role of food in bringing people and cultures together.",
        categoria: "Culture",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "October 2026",
        local: "",
        anfitriao: "UNICT",
        thumbnail: "assets/2026_outubro_WorldFoodDay1.jpg",
        alt: "World Food Day 2026"
    },

    {
        id: "week-of-languages-2026",
        titulo: "Week of Languages 2026",
        descricao: "The EUNICE Language Festival 2026, themed On the Move, offered a week of online and on-site activities celebrating linguistic and cultural diversity. The programme featured workshops, games, language cafés and creative activities. It promoted language learning, intercultural dialogue and interaction among students from different universities.",
        categoria: "Community",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "October 2026",
        local: "Online & on-site",
        anfitriao: "BTU and UMONS",
        thumbnail: "assets/2026_outubro_WeekOfLanguages1.jpg",
        alt: "Week of Languages 2026"
    },

    {
        id: "volunteering-camp-sustainable-and-inclusive-societies-2026",
        titulo: "Volunteering Camp: Sustainable and Inclusive Societies 2026",
        descricao: "The Sustainable and Inclusive Societies for a Better Future camp brought together students from different EUNICE universities for volunteering activities focused on sustainability, inclusion and community engagement. Through collaboration and intercultural exchange, participants contributed to local communities, developed their sense of social responsibility and strengthened connections across the alliance.",
        categoria: "Sustainability",
        keyCompetences: ["Global intercultural competence", "Self-management"],
        data: "July 2026",
        local: "",
        anfitriao: "UoP",
        thumbnail: "assets/2026_julho_VolunteeringCamp_SustainableAndInclusiveSocieties1.jpg",
        alt: "Volunteering Camp: Sustainable and Inclusive Societies 2026"
    },

    {
        id: "volunteering-camp-green-makers-2026",
        titulo: "Volunteering Camp: Green Makers 2026",
        descricao: "The Green Makers Camp brought together 18 students from across the EUNICE alliance. Participants embarked on a hands-on experience centred on three themes: sustainability, heritage and community.",
        categoria: "Sustainability",
        keyCompetences: ["Global intercultural competence", "Self-management"],
        data: "July 2026",
        local: "",
        anfitriao: "UMONS and UPHF",
        thumbnail: "assets/2026_julho_VolunteeringCamp_GreenMakes1.jpg",
        alt: "Volunteering Camp: Green Makers 2026"
    },

    {
        id: "eunice-playlist-2026",
        titulo: "EUNICE Playlist 2026",
        descricao: "EUNICE Playlist invited the university community to celebrate European Music Day through a shared playlist. Each partner university contributed selected songs. The initiative showcased Europe's cultural and linguistic diversity, encouraging participants to discover new artists, musical traditions and the identities of EUNICE countries.",
        categoria: "Culture",
        keyCompetences: ["Technical competence", "Digital competence"],
        data: "June 2026",
        local: "",
        anfitriao: "All EUNICE universities",
        thumbnail: "assets/2026_junho_EUNICEPlaylist1.jpg",
        alt: "EUNICE Playlist 2026"
    },

    {
        id: "eunice-running-day-2026",
        titulo: "EUNICE Running Day 2026",
        descricao: "EUNICE Running Day 2026 invited students and staff across the alliance to take part in walking and running challenges. The initiative encouraged participants to get active. It promoted wellbeing, healthy lifestyles and community spirit.",
        categoria: "Sports",
        keyCompetences: ["Digital competence", "Self-management"],
        data: "June 2026",
        local: "",
        anfitriao: "All EUNICE universities",
        thumbnail: "assets/2026_junho_EUNICERunningDay1.jpg",
        alt: "EUNICE Running Day 2026"
    },

    {
        id: "palio-dateneo-2026",
        titulo: "Palio d'Ateneo 2026",
        descricao: "Palio d'Ateneo 2026 brought EUNICE students from across the alliance to Catania. The three-day programme combined sport, cultural exchange and community-building. Through these shared experiences, the event strengthened European friendships.",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "May 2026",
        local: "Catania",
        anfitriao: "UNICT",
        thumbnail: "assets/2026_maio_Palio1.jpg",
        alt: "Palio d'Ateneo 2026"
    },

    {
        id: "eunice-odyssey-escape-room-2026",
        titulo: "EUNICE Odyssey: Escape Room 2026",
        descricao: "EUNICE Odyssey 2026 was a virtual escape room that took participants on a time-travel adventure across the ten EUNICE countries. A complementary on-campus activity was also organised at the University of Cantabria. Together, they encouraged engagement with European culture, history and values.",
        categoria: "Games",
        keyCompetences: ["Problem solving", "Cognitive flexibility"],
        data: "May 2026",
        local: "Online",
        anfitriao: "UC",
        thumbnail: "assets/2026_maio_EUNICEOdyssey_EscapeRoom1.jpg",
        alt: "EUNICE Odyssey: Escape Room 2026"
    },

    {
        id: "celebration-of-earth-day-2026",
        titulo: "Celebration of Earth Day 2026",
        descricao: "Earth Day 2026 highlighted EUNICE's commitment to sustainability. Students and staff were encouraged to reflect on current environmental challenges. The initiative also promoted responsible action towards a greener future.",
        categoria: "Sustainability",
        keyCompetences: ["Technical competence", "Teamworking"],
        data: "April 2026",
        local: "",
        anfitriao: "UPV and UC",
        thumbnail: "assets/2026_abril_CelebrationOfEarthDay1.jpg",
        alt: "Celebration of Earth Day 2026"
    },

    {
        id: "football-tournament-2026",
        titulo: "Football Tournament 2026",
        descricao: "The 2026 Football Tournament had a strong international dimension, with two teams from the EUNICE alliance taking part. These teams brought together students from several institutions: Université Polytechnique Hauts-de-France (France), University of Cantabria (Spain), Poznan University of Technology (Poland) and Polytechnic University of Viseu (Portugal).",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "March 2026",
        local: "",
        anfitriao: "UMONS",
        thumbnail: "assets/2026_março_FootballTournament1.jpg",
        alt: "Football Tournament 2026"
    },

    {
        id: "international-womens-day-wall-of-femme-2026",
        titulo: "International Women's Day: Wall of Femme 2026",
        descricao: "International Women's Day 2026 celebrated ten inspiring EUNICE students. The initiative highlighted their achievements, resilience and ambitions. It also promoted gender equality and the empowerment of future generations.",
        categoria: "Community",
        keyCompetences: ["Global intercultural competence", "Self-management"],
        data: "March 2026",
        local: "",
        anfitriao: "All EUNICE universities",
        thumbnail: "assets/2026_março_InternationalWomensDay_WallOfFemme1.jpg",
        alt: "International Women's Day: Wall of Femme 2026"
    },

    {
        id: "alliance-games-2025",
        titulo: "Alliance Games 2025",
        descricao: "The EUNICE Alliance Games 2025 brought students to Viseu, Portugal, for five days of sport and culture. The programme featured volleyball, basketball and cultural activities. The event fostered teamwork, friendship, intercultural exchange and European spirit.",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "November 2025",
        local: "Viseu",
        anfitriao: "UPV and UoP",
        thumbnail: "assets/2025_novembro_AllianceGames1.jpg",
        alt: "Alliance Games 2025"
    },

    {
        id: "day-of-languages-2025",
        titulo: "Day of Languages 2025",
        descricao: "EUNICE Day of Languages 2025 celebrated Europe's linguistic diversity. The programme included interactive activities, language taster sessions and cultural events. Participants were encouraged to explore different languages and strengthen their intercultural understanding.",
        categoria: "Community",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "October 2025",
        local: "",
        anfitriao: "All EUNICE universities",
        thumbnail: "assets/2025_outubro_DayOfLanguages1.jpg",
        alt: "Day of Languages 2025"
    },

    {
        id: "volunteering-camp-2025",
        titulo: "Volunteering Camp 2025",
        descricao: "EUNICE's first Volunteering Camp brought students to Viseu, Portugal, to work on biodiversity and environmental sustainability. The programme included fieldwork, workshops and intercultural exchange. Through these activities, participants explored risk management and conservation challenges.",
        categoria: "Sustainability",
        keyCompetences: ["Global intercultural competence", "Self-management"],
        data: "July 2025",
        local: "Viseu",
        anfitriao: "UPV, KAU and UoP",
        thumbnail: "assets/2025_julho_VolunteeringCamp1.jpg",
        alt: "Volunteering Camp 2025"
    },

    {
        id: "eunice-music-concert-2025",
        titulo: "EUNICE Music Concert 2025",
        descricao: "The EUNICE Music Concert was a cultural and musical gathering that brought together Portuguese and Polish traditions through music, dance and jazz. The event celebrated cultural diversity and encouraged intercultural exchange. Through the universal language of music, it strengthened connections between EUNICE university communities.",
        categoria: "Culture",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "May 2025",
        local: "",
        anfitriao: "PUT",
        thumbnail: "assets/2025_maio_EUNICEMusicConcert1.jpg",
        alt: "EUNICE Music Concert 2025"
    },

    {
        id: "palio-dateneo-2025",
        titulo: "Palio d'Ateneo 2025",
        descricao: "Palio d'Ateneo 2025 brought EUNICE students to Catania, Sicily, for three days of sporting competitions. Participants competed alongside Italian students in an international university setting. The event promoted teamwork, intercultural exchange and engagement across universities.",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "May 2025",
        local: "Catania",
        anfitriao: "UNICT",
        thumbnail: "assets/2025_maio_Palio1.jpg",
        alt: "Palio d'Ateneo 2025"
    },

    {
        id: "eunice-on-route-escape-room-2025",
        titulo: "EUNICE On Route: Escape Room 2025",
        descricao: "EUNICE On Route was a virtual escape room celebrating Europe Day 2025. Participants travelled through EUNICE countries, solving puzzles and answering cultural questions along the way. The challenge allowed them to earn a personalised EUNICE passport.",
        categoria: "Games",
        keyCompetences: ["Problem solving", "Cognitive flexibility"],
        data: "May 2025",
        local: "Online",
        anfitriao: "UC",
        thumbnail: "assets/2025_maio_EUNICEOnRoute_EscapeRoom1.jpg",
        alt: "EUNICE On Route: Escape Room 2025"
    },

    {
        id: "e-chess-tournament-2025",
        titulo: "E-Chess Tournament 2025",
        descricao: "The E-Chess Tournament 2025 gathered over 70 students, PhD candidates and staff from EUNICE universities in an online competition. Held as part of the European Month celebrations, it promoted strategic thinking and sportsmanship. The tournament also encouraged intercultural exchange and European cooperation.",
        categoria: "Games",
        keyCompetences: ["Problem solving", "Digital competence"],
        data: "May 2025",
        local: "Online",
        anfitriao: "PUT",
        thumbnail: "assets/2025_maio_E-ChessTournament1.jpg",
        alt: "E-Chess Tournament 2025"
    },

    {
        id: "wall-of-femme-2025",
        titulo: "Wall of Femme 2025",
        descricao: "Wall of Femme 2025 celebrated International Women's Day by highlighting inspiring women from across the EUNICE alliance. The initiative showcased their academic journeys and achievements. It also shared their advice, with the aim of encouraging future generations.",
        categoria: "Community",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "March 2025",
        local: "",
        anfitriao: "All EUNICE universities",
        thumbnail: "assets/2025_março_WallOfFemme1.jpg",
        alt: "Wall of Femme 2025"
    },

    {
        id: "alliance-games-2024",
        titulo: "Alliance Games 2024",
        descricao: "The EUNICE Alliance Games 2024 brought together more than 80 students from partner universities in Valenciennes, France. The programme combined mixed volleyball and basketball tournaments with cultural activities. The event encouraged international exchange and created opportunities to strengthen connections across the alliance.",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "October 2024",
        local: "Valenciennes",
        anfitriao: "UPHF",
        thumbnail: "assets/2024_outubro_AllianceGames1.jpg",
        alt: "Alliance Games 2024"
    },

    {
        id: "virtual-escape-room-2024",
        titulo: "Virtual Escape Room 2024",
        descricao: "Code Europa: The Disruptor Dilemma was a virtual escape room created to celebrate Europe Day and encourage engagement with the European Elections. Players became intelligence agents tasked with protecting Europe, solving puzzles and uncovering clues. Along the way, they learned about EU institutions, democratic participation and key European challenges.",
        categoria: "Games",
        keyCompetences: ["Problem solving", "Cognitive flexibility"],
        data: "May 2024",
        local: "Online",
        anfitriao: "UC",
        thumbnail: "assets/2024_maio_VirtualEscapeRoom1.jpg",
        alt: "Virtual Escape Room 2024"
    },

    {
        id: "e-chess-tournament-2023",
        titulo: "E-Chess Tournament 2023",
        descricao: "The EUNICE E-Chess Tournament was an online competition held during EUNICE Weeks 2023, bringing together students and staff from partner universities. Organised by the University of Mons, it followed a Swiss-format system. The tournament fostered friendly competition, intercultural exchange and community engagement.",
        categoria: "Games",
        keyCompetences: ["Problem solving", "Digital competence"],
        data: "November 2023",
        local: "Online",
        anfitriao: "PUT",
        thumbnail: "assets/2023_novembro_E-ChessTournament1.jpg",
        alt: "E-Chess Tournament 2023"
    },

    {
        id: "eunice-week-2023",
        titulo: "EUNICE Week 2023",
        descricao: "EUNICE Week was a Europe-wide festival organised by the EUNICE alliance, bringing together students and university communities through cultural, academic and sporting activities. The programme promoted European identity, multilingualism, intercultural understanding and mobility. It also fostered international collaboration and the development of global skills across partner universities.",
        categoria: "Community",
        keyCompetences: ["Global intercultural competence", "Communication"],
        data: "November 2023",
        local: "Across Europe",
        anfitriao: "All EUNICE universities",
        thumbnail: "assets/2023_novembro_EUNICEWeek1.jpg",
        alt: "EUNICE Week 2023"
    },

    {
        id: "alliance-games-volleyball-tournament-2023",
        titulo: "Alliance Games: Volleyball Tournament 2023",
        descricao: "This international mixed volleyball tournament took place at Poznan University of Technology, in Poland. Teams from EUNICE universities travelled there to represent their institutions in competition. The event was an opportunity to showcase sporting excellence on an international stage.",
        categoria: "Sports",
        keyCompetences: ["Global intercultural competence", "Teamworking"],
        data: "October 2023",
        local: "Poznań",
        anfitriao: "PUT",
        thumbnail: "assets/2023_outubro_AllianceGames1.jpg",
        alt: "Alliance Games: Volleyball Tournament 2023"
    }
];


// ---------- Activities: filtros (roda interativa + pílulas) e lista ----------
var categoriaAtual = null;
var categoriasRoda = ["Sports", "Culture", "Community", "Sustainability", "Games"];
var coresRoda = { "Culture": "#88AEFF", "Community": "#C897F4", "Sports": "#FF8379", "Sustainability": "#71C966", "Games": "#E2C069" };
var rotacao = -90;
var temporizador = null;
var iconeTag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>';

// Cria as tags das key competences de uma atividade
function tagsCompetencias(a, classe) {
    var html = "";
    for (var i = 0; i < a.keyCompetences.length; i++) {
        html += '<span class="' + classe + ' competencia">' + a.keyCompetences[i] + '</span>';
    }
    return html;
}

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
        html += '<a class="cartao-atividade" href="activity.html#' + a.id + '" aria-label="View activity: ' + a.titulo + '">' +
            '<div class="foto"><img src="' + a.thumbnail + '" alt="' + a.alt + '" loading="lazy"></div>' +
            '<div class="texto"><h3>' + a.titulo + '</h3>' +
            '<span class="tag"><i style="background-color: ' + coresRoda[a.categoria] + '"></i>' + a.categoria + '</span>' +
            '<div class="competencias">' + tagsCompetencias(a, "chip") + '</div></div></a>';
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
        (a.local ? '<span><img src="' + detalheImgs + '7577d.svg" alt="">' + a.local + '</span>' : '') +
        '<span class="organizado"><img src="' + detalheImgs + '38765.svg" alt=""><span>Organized by</span><span>' + a.anfitriao + '</span></span>' +
        '<span class="etiqueta">' + a.categoria + '</span>' +
        tagsCompetencias(a, "etiqueta");

    var galeria = "";
    for (var g = 0; g < 7; g++) {
        var src, alt, legenda;
        if (summer) {
            src = detalheImgs + galeriaSummer[g].src; alt = galeriaSummer[g].alt; legenda = galeriaSummer[g].legenda;
        } else {
            var outra = atividades[(pos + g) % n];
            src = outra.thumbnail; alt = outra.alt; legenda = (g === 0) ? "Main Event" : "";
        }
        galeria += '<figure><img src="' + src + '" alt="' + alt + '">' + (legenda ? '<figcaption>' + legenda + '</figcaption>' : '') + '</figure>';
    }
    document.getElementById("galeria").innerHTML = galeria;

    var texto = summer ? "<p>" + textoSummerSchool[0] + "</p><p>" + textoSummerSchool[1] + "</p>" : "<p>" + a.descricao + "</p>";
    document.getElementById("intro").innerHTML = texto;

    var rel = "";
    for (var r = 1; r <= 3; r++) {
        var o = atividades[(pos + r) % n];
        var thumbnail = summer ? detalheImgs + relacionadasSummer[r - 1] : o.thumbnail;
        rel += '<a class="cartao-rel" href="activity.html#' + o.id + '" aria-label="View activity: ' + o.titulo + '"><div class="topo-img"><img src="' + thumbnail + '" alt="' + o.alt + '"></div>' +
            '<div class="corpo"><span class="cat">' + o.categoria + '</span><h3>' + o.titulo + '</h3><p>' + o.descricao + '</p>' +
            '<span class="ver">View <img src="' + detalheImgs + '1596f.svg" alt=""></span><span class="data">' + o.data + '</span></div></a>';
    }
    document.getElementById("relacionadas").innerHTML = rel;
    window.scrollTo(0, 0);
}