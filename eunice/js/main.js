// Dados do site (arrays e objetos) - extraídos do projeto original
var atividades = [
 {
  "id": "international-summer-school-2026",
  "titulo": "International Summer School 2026",
  "descricao": "Two weeks of hands-on workshops focused on sustainable energy and digital transformation.",
  "categoria": "Culture",
  "imagem": "activities/international-summer-school.jpg",
  "alt": "Students collaborating around a table during the EUNICE Summer School",
  "data": "12–24 July 2026",
  "local": "Valenciennes, France",
  "anfitriao": "Université Polytechnique Hauts-de-France",
  "destaque": "Alliance members shared stories, ideas and creative work across cultures."
 },
 {
  "id": "sunrise-running-club",
  "titulo": "Sunrise Running Club",
  "descricao": "Start the day with an easy-paced community run along the river.",
  "categoria": "Sports",
  "imagem": "activities/sunrise-running-club.jpg",
  "alt": "A group gathering on an outdoor basketball court",
  "data": "12–24 July 2026",
  "local": "Valenciennes, France",
  "anfitriao": "Université Polytechnique Hauts-de-France",
  "destaque": "Students from across the alliance joined a day of movement and team spirit."
 },
 {
  "id": "stories-in-motion",
  "titulo": "Stories in Motion",
  "descricao": "Explore local stories through movement, music, and creative expression.",
  "categoria": "Culture",
  "imagem": "activities/stories-in-motion.jpg",
  "alt": "Performers wearing traditional costumes outdoors",
  "data": "18 June 2026",
  "local": "Catania, Italy",
  "anfitriao": "University of Catania",
  "destaque": "Alliance members shared stories, ideas and creative work across cultures."
 },
 {
  "id": "neighbourhood-picnic",
  "titulo": "Neighbourhood Picnic",
  "descricao": "Bring something to share and spend a relaxed afternoon together.",
  "categoria": "Celebrations",
  "imagem": "activities/neighbourhood-picnic.jpg",
  "alt": "People gathered around a canopy outdoors",
  "data": "30 May 2026",
  "local": "Poznań, Poland",
  "anfitriao": "Poznań University of Technology",
  "destaque": "Our university communities came together for a memorable shared experience."
 },
 {
  "id": "balance-and-breathe",
  "titulo": "Balance & Breathe",
  "descricao": "A friendly outdoor session focused on mobility, balance, and breath.",
  "categoria": "Physical Stands",
  "imagem": "activities/balance-and-breathe.jpg",
  "alt": "An instructor leading a group by a swimming pool",
  "data": "14 May 2026",
  "local": "Vaasa, Finland",
  "anfitriao": "University of Vaasa",
  "destaque": "Participants explored practical ways to support movement and wellbeing."
 },
 {
  "id": "croquet-on-the-lawn",
  "titulo": "Croquet on the Lawn",
  "descricao": "Learn the basics, form a team, and enjoy a classic garden game.",
  "categoria": "Games",
  "imagem": "activities/croquet-on-the-lawn.jpg",
  "alt": "A group of people playing croquet on a lawn",
  "data": "27 April 2026",
  "local": "Mons, Belgium",
  "anfitriao": "University of Mons",
  "destaque": "Mixed university teams connected through playful, hands-on challenges."
 },
 {
  "id": "community-frisbee",
  "titulo": "Community Frisbee",
  "descricao": "A social, no-pressure match for new and experienced players alike.",
  "categoria": "Sports",
  "imagem": "activities/community-frisbee.jpg",
  "alt": "A group playing frisbee on a field",
  "data": "9 April 2026",
  "local": "Santander, Spain",
  "anfitriao": "University of Cantabria",
  "destaque": "Students from across the alliance joined a day of movement and team spirit."
 },
 {
  "id": "open-air-cinema",
  "titulo": "Open-Air Cinema",
  "descricao": "Settle in under the evening sky for a film chosen by the community.",
  "categoria": "Culture",
  "imagem": "activities/open-air-cinema.jpg",
  "alt": "A crowd seated outdoors in front of a stage",
  "data": "21 March 2026",
  "local": "Karlskrona, Sweden",
  "anfitriao": "Blekinge Institute of Technology",
  "destaque": "Alliance members shared stories, ideas and creative work across cultures."
 },
 {
  "id": "summer-field-day",
  "titulo": "Summer Field Day",
  "descricao": "A joyful afternoon of team relays, music, and seasonal treats.",
  "categoria": "Celebrations",
  "imagem": "activities/summer-field-day.jpg",
  "alt": "Children taking part in an outdoor balloon race",
  "data": "8 March 2026",
  "local": "Catania, Italy",
  "anfitriao": "University of Catania",
  "destaque": "Our university communities came together for a memorable shared experience."
 },
 {
  "id": "everyday-strength",
  "titulo": "Everyday Strength",
  "descricao": "Build confidence with simple standing exercises for all abilities.",
  "categoria": "Physical Stands",
  "imagem": "activities/everyday-strength.jpg",
  "alt": "A group taking part in a gym activity",
  "data": "24 February 2026",
  "local": "Bydgoszcz, Poland",
  "anfitriao": "WSG University",
  "destaque": "Participants explored practical ways to support movement and wellbeing."
 },
 {
  "id": "playground-classics",
  "titulo": "Playground Classics",
  "descricao": "Rediscover favourite team games in a lively, welcoming session.",
  "categoria": "Games",
  "imagem": "activities/playground-classics.jpg",
  "alt": "A group playing a traditional outdoor game",
  "data": "10 February 2026",
  "local": "Valenciennes, France",
  "anfitriao": "Université Polytechnique Hauts-de-France",
  "destaque": "Mixed university teams connected through playful, hands-on challenges."
 },
 {
  "id": "throw-and-catch",
  "titulo": "Throw & Catch",
  "descricao": "Sharpen coordination with playful drills and a friendly mini-match.",
  "categoria": "Sports",
  "imagem": "activities/throw-and-catch.jpg",
  "alt": "A team playing frisbee on a grass field",
  "data": "29 January 2026",
  "local": "Vaasa, Finland",
  "anfitriao": "University of Vaasa",
  "destaque": "Students from across the alliance joined a day of movement and team spirit."
 },
 {
  "id": "around-the-fire",
  "titulo": "Around the Fire",
  "descricao": "Share songs and stories in a warm evening gathering for everyone.",
  "categoria": "Culture",
  "imagem": "activities/around-the-fire.jpg",
  "alt": "A group standing together around a fire",
  "data": "16 December 2025",
  "local": "Mons, Belgium",
  "anfitriao": "University of Mons",
  "destaque": "Alliance members shared stories, ideas and creative work across cultures."
 },
 {
  "id": "welcome-weekend",
  "titulo": "Welcome Weekend",
  "descricao": "Meet neighbours, discover local groups, and celebrate new beginnings.",
  "categoria": "Celebrations",
  "imagem": "activities/welcome-weekend.jpg",
  "alt": "People sitting together in a circle outdoors",
  "data": "3 December 2025",
  "local": "Santander, Spain",
  "anfitriao": "University of Cantabria",
  "destaque": "Our university communities came together for a memorable shared experience."
 },
 {
  "id": "posture-workshop",
  "titulo": "Posture Workshop",
  "descricao": "Practical guidance for moving comfortably throughout the day.",
  "categoria": "Physical Stands",
  "imagem": "activities/posture-workshop.jpg",
  "alt": "A participant throwing a ball during a sports activity",
  "data": "19 November 2025",
  "local": "Karlskrona, Sweden",
  "anfitriao": "Blekinge Institute of Technology",
  "destaque": "Participants explored practical ways to support movement and wellbeing."
 },
 {
  "id": "big-team-challenge",
  "titulo": "Big Team Challenge",
  "descricao": "Solve playful challenges together in this cooperative outdoor game.",
  "categoria": "Games",
  "imagem": "activities/big-team-challenge.jpg",
  "alt": "A team taking part in an outdoor group challenge",
  "data": "6 November 2025",
  "local": "Poznań, Poland",
  "anfitriao": "Poznań University of Technology",
  "destaque": "Mixed university teams connected through playful, hands-on challenges."
 }
];

var categorias = ["All","Sports","Culture","Celebrations","Physical Stands","Games"];

var estatisticas = [{"valor": "10", "rotulo": "COUNTRIES", "descricao": "Schools and campuses within the Eunice network"}, {"valor": "25+", "rotulo": "Activities", "descricao": "Joint workshops, clubs & extracurricular events hosted"}, {"valor": "1,500+", "rotulo": "ACTIVE Students", "descricao": "Students participating across all initiatives"}];

var testemunhos = [
 {
  "nome": "Mafalda Silva",
  "funcao": "Student",
  "instituicao": "Polytechnic University of Viseu",
  "citacao": "Competing in the EUNICE Alliance Games was unforgettable. It taught me the true value of teamwork, friendship, and international sportsmanship.",
  "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjByZXNlYXJjaGVyJTIwd29tYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc5MTkxMDAxM3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Camille Lauren",
  "funcao": "Engineering Student",
  "instituicao": "Université Polytechnique Hauts-de-France",
  "citacao": "The EUNICE Alliance Games in Valenciennes were unforgettable, showing me the power of teamwork and intercultural exchange.",
  "avatar": "https://images.unsplash.com/photo-1589386417686-0d34b5903d23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx5b3VuZyUyMG1hbiUyMHNtaWxpbmclMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3OTE5MTAwMTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 4
 },
 {
  "nome": "Prof. Eero Heikkinen",
  "funcao": "Assistant Professor",
  "instituicao": "University of Vaasa",
  "citacao": "EUNICE Volunteering Camps offer unique hands-on learning. Seeing students collaborate on real environmental challenges is deeply inspiring.",
  "avatar": "https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBwcm9mZXNzb3IlMjBhY2FkZW1pYyUyMGxlYWRlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc5MTkxMDAyMnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Eleni Papadopoulou",
  "funcao": "Activities Coordinator",
  "instituicao": "University of the Peloponnese",
  "citacao": "EUNICE brings our European university community together through unique cultural and interactive initiatives that develop practical skills and lifelong global networks.",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Lukas Brandt",
  "funcao": "PhD Candidate",
  "instituicao": "University of Catabria",
  "citacao": "The joint research seminars connected me with colleagues across Europe and opened collaborations I never expected",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Sofia Marchetti",
  "funcao": "Student",
  "instituicao": "University of Catania",
  "citacao": "My mobility semester through EUNICE changed how I see learning, teamwork and living in another culture.",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Dr. Anna Kowalczyk",
  "funcao": "Senior Lecture",
  "instituicao": "Poznań University of Technology",
  "citacao": "Co-teaching with partner universities has enriched my classroom and brought real international perspectives to students.",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Marie Dubois",
  "funcao": "Programme Officer",
  "instituicao": "Université Polytechnique Hauts-de-France",
  "citacao": "EUNICE makes cooperation between our campuses feel natural, with shared goals and a genuinely open community.",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Nikos Alexiou",
  "funcao": "Volunteer Coordinator",
  "instituicao": "University of the Peloponnese",
  "citacao": "Watching volunteers from different countries work together on local projects is the best proof of what the alliance achieves.",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },
 {
  "nome": "Jonas Virtanen",
  "funcao": "Master's Student",
  "instituicao": "University of Vaasa",
  "citacao": "The Summer School gave me practical skills and friends from a dozen countries, all in just two weeks.",
  "avatar": "https://images.unsplash.com/photo-1758685734463-98672a67dd1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzZW5pb3IlMjBtYWxlJTIwcHJvZmVzc29yJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc5MTkxMDA0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
  "estrelas": 5
 },


];

var atual = 0;

// elementos da página
var citacao = document.getElementById("t-quote");
var nome = document.getElementById("t-name");
var funcao = document.getElementById("t-role");
var instituicao = document.getElementById("t-inst");
var caixaPontos = document.getElementById("t-dots");

// criar os pontos (só se a caixa existir nesta página)
// testemunhos: pontos, setas e primeiro (só na home)
if (caixaPontos) {
  // criar os pontos
  for (var i = 0; i < testemunhos.length; i++) {
    var ponto = document.createElement("button");
    ponto.setAttribute("data-i", i);
    ponto.onclick = function () {
      mostrar(Number(this.getAttribute("data-i")));
    };
    caixaPontos.appendChild(ponto);
  }

  // setas
  document.getElementById("t-prev").onclick = function () {
    mostrar(atual - 1);
  };
  document.getElementById("t-next").onclick = function () {
    mostrar(atual + 1);
  };

  // mostrar o primeiro
  mostrar(0);
}

// mostrar um testemunho
function mostrar(n) {
  if (n < 0) n = testemunhos.length - 1;
  if (n >= testemunhos.length) n = 0;
  atual = n;

  citacao.textContent = '"' + testemunhos[n].citacao + '"';
  nome.textContent = testemunhos[n].nome;
  funcao.textContent = testemunhos[n].funcao;
  instituicao.textContent = testemunhos[n].instituicao;

  // marcar o ponto ativo
  var pontos = caixaPontos.children;
  for (var j = 0; j < pontos.length; j++) {
    pontos[j].className = "";
  }
  pontos[n].className = "on";
}

// setas


var publicacoes = {
 "youtube": [
  {
   "titulo": "EUNICE Weeks 2023 EUNICE Days",
   "subtitulo": "Highlights and key community milestones from our alliance gathering.",
   "imagem": "social/youtube-1.jpg",
   "url": "https://youtu.be/rG3g1iB0xY0"
  },
  {
   "titulo": "EUNICE Weeks 2023 - Alliance Games",
   "subtitulo": "Celebrating teamwork, sportsmanship, and intercultural competitions.",
   "imagem": "social/youtube-2.jpg",
   "url": "https://youtu.be/aG76siR2bFA"
  },
  {
   "titulo": "EUNICE Alliance Games 2024",
   "subtitulo": "Student athletes unite across partner universities for the annual tournaments.",
   "imagem": "social/youtube-3.jpg",
   "url": "https://youtu.be/S9frsWwYtaM"
  },
  {
   "titulo": "EUNICE Day of Languages 2025",
   "subtitulo": "Exploring linguistic diversity and shared European cultural exchange.",
   "imagem": "social/youtube-4.jpg",
   "url": "https://youtu.be/1GMLYGSnWb4"
  },
  {
   "titulo": "EUNICE Odyssey 2026",
   "subtitulo": "A virtual journey connecting students and educators across partner campuses.",
   "imagem": "social/youtube-5.jpg",
   "url": "https://youtu.be/Knk8X_TeTRw"
  }
 ],
 "linkedin": [
  {
   "titulo": "International Women's Day - Wall of Femme",
   "subtitulo": "Highlighting inspiring women researchers and leaders across the alliance.",
   "imagem": "social/linkedin-1.jpg",
   "url": "https://www.linkedin.com/posts/eunice-european-university_8-march-eunice-women-inspiring-stories-activity-7434965200593920001-jz7q"
  },
  {
   "titulo": "Celebration of Earth Day",
   "subtitulo": "Showcasing student-led green initiatives and sustainability research projects.",
   "imagem": "social/linkedin-2.jpg",
   "url": "https://www.linkedin.com/posts/eunice-european-university_on-22nd-april-we-celebrate-earth-day-activity-7452637551233806337-vt1r"
  },
  {
   "titulo": "EUNICE Odyssey",
   "subtitulo": "Collaborative virtual escape room connecting students across European campuses.",
   "imagem": "social/linkedin-3.jpg",
   "url": "https://www.linkedin.com/posts/eunice-european-university_eunice-odyssey-virtual-escape-room-last-activity-7464995652876476419-tWYn"
  },
  {
   "titulo": "Alliance Games 2025",
   "subtitulo": "Empowering international student athletes through sport and cooperation.",
   "imagem": "social/linkedin-4.jpg",
   "url": "https://www.linkedin.com/posts/eunice-european-university_eunice-customisededucation-europeanuniversity-activity-7393965552685432832-TFXo"
  },
  {
   "titulo": "Day of Languages",
   "subtitulo": "Celebrating how multilingualism and language learning foster inclusion.",
   "imagem": "social/linkedin-5.jpg",
   "url": "https://www.linkedin.com/posts/eunice-european-university_languages-unite-how-languages-shape-inclusion-activity-7509235408858193920-w4qo"
  }
 ],
 "instagram": [
  {
   "titulo": "Alliance Games 2026",
   "subtitulo": "Athletes across 10 European universities come together for the annual games.",
   "imagem": "social/instagram-1.jpg",
   "url": "https://www.instagram.com/eunice_uni_/p/DezA1RpjBrS/"
  },
  {
   "titulo": "World Food Day 2026",
   "subtitulo": "Discovering regional flavours and sustainable food traditions from our campuses.",
   "imagem": "social/instagram-2.jpg",
   "url": "https://www.instagram.com/eunice_uni_/p/DejBLfujB5Y/"
  },
  {
   "titulo": "EUNICE Odyssey",
   "subtitulo": "Students join forces to solve interactive challenges across Europe.",
   "imagem": "social/instagram-3.jpg",
   "url": "https://www.instagram.com/eunice_uni_/p/DYM0QwFDC-s/"
  },
  {
   "titulo": "Celebration of Earth Day",
   "subtitulo": "Campus community actions championing biodiversity and climate resilience.",
   "imagem": "social/instagram-4.jpg",
   "url": "https://www.instagram.com/eunice_uni_/p/DXbXajajK4J/"
  },
  {
   "titulo": "International Women's Day - Wall of Femme",
   "subtitulo": "Sharing the stories and achievements of inspiring women in our community.",
   "imagem": "social/instagram-5.jpg?v=2",
   "url": "https://www.instagram.com/eunice_uni_/p/DVYI8hNDMqx/"
  }
 ],
 "facebook": [
  {
   "titulo": "World Food Day 2026",
   "subtitulo": "Celebrating culinary heritage and shared campus traditions across Europe.",
   "imagem": "social/facebook-1.jpg",
   "url": "https://www.facebook.com/share/v/1FC8QCRMwC/"
  },
  {
   "titulo": "EUNICE Playlist",
   "subtitulo": "Curated soundtrack featuring musical selections from our partner universities.",
   "imagem": "social/facebook-2.jpg",
   "url": "https://www.facebook.com/photo/?fbid=1441824337970892&set=a.443799591106710"
  },
  {
   "titulo": "EUNICE Odyssey",
   "subtitulo": "An interactive quest bringing students together in a virtual escape room.",
   "imagem": "social/facebook-3.jpg",
   "url": "https://www.facebook.com/photo/?fbid=1413926910760635&set=a.443799591106710"
  },
  {
   "titulo": "Celebration of Earth Day",
   "subtitulo": "Promoting environmental awareness and sustainability projects across campuses.",
   "imagem": "social/facebook-4.jpg",
   "url": "https://www.facebook.com/photo.php?fbid=1388302159989777&set=pb.100064300173042.-2207520000&type=3"
  },
  {
   "titulo": "International Women's Day - Wall of Femme",
   "subtitulo": "Honouring women shaping education, research, and innovation in EUNICE.",
   "imagem": "social/facebook-5.jpg",
   "url": "https://www.facebook.com/photo.php?fbid=1348994803920513&set=pb.100064300173042.-2207520000&type=3"
  }
 ]
};

var textoSummerSchool = ["In July 2026, the Université Polytechnique Hauts-de-France hosted the EUNICE International Summer School, bringing together students from across the alliance for two weeks of hands-on workshops focused on sustainable energy and digital transformation.", "Participants worked in multicultural teams on real regional challenges, attended talks by experts from partner universities, and took part in cultural visits around Valenciennes. The programme ended with a final showcase where each team presented its project to a panel of academics and local partners."];

// ==========================================================
// Lógica e interatividade do site
// ==========================================================

// ---------- Menu móvel (hambúrguer) ----------
function iniciarMenu() {
    var botao = document.getElementById("hamburguer");
    var menu = document.getElementById("menu-movel");
    if (!botao || !menu) { return; }
    botao.addEventListener("click", function () {
        menu.classList.toggle("aberto");
    });
}

// ---------- Home: estatísticas ----------
function mostrarEstatisticas() {
    var html = "";
    for (var i = 0; i < estatisticas.length; i++) {
        var e = estatisticas[i];
        html += '<div class="estatistica"><strong>' + e.valor + '</strong><h3>' + e.rotulo + '</h3><p>' + e.descricao + '</p></div>';
    }
    document.getElementById("estatisticas").innerHTML = html;
}

// ---------- Home: carrossel de testemunhos ----------
var indice = 0;
var pausado = false;
var estrela = '<svg viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';

function mostrarTestemunho() {
    var t = testemunhos[indice];
    var estrelas = "";
    for (var i = 0; i < t.estrelas; i++) { estrelas += estrela; }
    document.getElementById("avatar").innerHTML = '<img src="' + t.avatar + '" alt="' + t.nome + '">';
    document.getElementById("estrelas").innerHTML = estrelas;
    document.getElementById("citacao").innerHTML = '"' + t.citacao + '"';
    document.getElementById("nome").innerHTML = t.nome;
    document.getElementById("funcao").innerHTML = t.funcao;
    document.getElementById("instituicao").innerHTML = t.instituicao;
    var pontos = document.getElementById("pontos").querySelectorAll("button");
    for (var j = 0; j < pontos.length; j++) {
        pontos[j].className = (j === indice) ? "atual" : "";
    }
}

function irPara(novo) {
    indice = (novo + testemunhos.length) % testemunhos.length;
    mostrarTestemunho();
}

function iniciarTestemunhos() {
    var caixaPontos = document.getElementById("pontos");
    for (var i = 0; i < testemunhos.length; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Go to testimonial " + (i + 1));
        b.addEventListener("click", (function (n) { return function () { irPara(n); }; })(i));
        caixaPontos.appendChild(b);
    }
    document.getElementById("anterior").addEventListener("click", function () { irPara(indice - 1); });
    document.getElementById("seguinte").addEventListener("click", function () { irPara(indice + 1); });
    var secao = document.getElementById("testemunhos");
    secao.addEventListener("mouseenter", function () { pausado = true; });
    secao.addEventListener("mouseleave", function () { pausado = false; });
    setInterval(function () { if (!pausado) { irPara(indice + 1); } }, 7000);
    mostrarTestemunho();
}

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
            }
            if (!estavaAberto) {
                item.classList.add("aberto");
                this.setAttribute("aria-expanded", "true");
            }
        });
    }
}

// ---------- About: "Latest from EUNICE" (carrossel de redes sociais) ----------
var redes = ["youtube", "linkedin", "instagram", "facebook"];
var nomesRedes = { youtube: "YouTube", linkedin: "LinkedIn", instagram: "Instagram", facebook: "Facebook" };
var contas = { youtube: "@euniceuniversity", instagram: "@eunice_uni_", linkedin: "@euniceeuropeanuniversity", facebook: "@euniceuniversity" };
var iconesRedes = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.3" y="5.2" width="19.4" height="13.6" rx="4"/><path class="icon-cutout" d="m10 8.9 5.7 3.1-5.7 3.1V8.9Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4"/><circle class="icon-cutout" cx="7.2" cy="8" r="1.4"/><path class="icon-cutout" d="M6 10.3h2.5V18H6zm4.3 0h2.4v1.1c.8-1 1.7-1.4 3-1.4 2.2 0 3.5 1.4 3.5 4.2V18h-2.6v-3.4c0-1.5-.5-2.3-1.7-2.3-1.3 0-2 1-2 2.7v3h-2.6v-7.7Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5"/><circle class="icon-line" cx="12" cy="12" r="4.4"/><circle class="icon-cutout" cx="17.8" cy="6.4" r="1.1"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path class="icon-cutout" d="M13.5 20v-7h2.4l.4-2.7h-2.8V8.6c0-.8.3-1.4 1.4-1.4h1.5V4.8c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.8H8V13h2.5v7h3Z"/></svg>'
};
var seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
var setaEsq = '<svg viewBox="0 0 24 24" aria-hidden="true" style="transform: rotate(180deg)"><path d="m9 5 7 7-7 7"/></svg>';
var play = '<svg class="play-icon" viewBox="0 0 52 52" aria-hidden="true"><path d="M16 10.6v30.8L41 26 16 10.6Z"/></svg>';

var redeAtual = "instagram";
var postAtivo = 1;
var direcao = "";

function desenharCarrossel() {
    var lista = publicacoes[redeAtual];
    var html = "";
    for (var o = -1; o <= 1; o++) {
        var p = lista[(postAtivo + o + lista.length) % lista.length];
        var centro = (o === 0);
        var classe = "post-card " + redeAtual + "-card " + (centro ? "is-active" : (o < 0 ? "is-side is-left" : "is-side is-right")) + (direcao ? " motion-" + direcao : "");
        var formato = (redeAtual === "youtube") ? "media-16x9" : "media-4x5";
        var video = "";
        if (redeAtual === "youtube") {
            video = (centro && p.url) ? '<a class="video-link" href="' + p.url + '" target="_blank" rel="noreferrer" aria-label="Watch ' + p.titulo + ' on YouTube">' + play + '</a>' : play;
        }
        html += '<article class="' + classe + '" data-offset="' + o + '"' + (centro ? '' : ' role="button" tabindex="0"') + '>' +
            '<header class="post-header"><img class="post-avatar" src="social/eunice-avatar.png" alt="EUNICE European University avatar"><span class="post-handle">' + contas[redeAtual] + '</span></header>' +
            '<div class="post-image ' + formato + '"><img src="' + p.imagem + '" alt="' + p.titulo + '" style="object-fit: contain"><div class="post-overlay"></div>' + video + '</div>' +
            '<div class="post-copy"><div class="post-copy-top"><h3>' + p.titulo + '</h3>' + (p.subtitulo ? '<p>' + p.subtitulo + '</p>' : '') + '</div>' +
            ((centro && p.url) ? '<a class="post-action-link" href="' + p.url + '" target="_blank" rel="noreferrer"><span>View original post</span><span class="action-arrow" aria-hidden="true">&gt;</span></a>' : '') +
            '</div></article>';
    }
    document.getElementById("pista").className = "carousel-track network-" + redeAtual;
    document.getElementById("pista").innerHTML = html;

    var pontos = document.getElementById("estado").querySelectorAll("button");
    for (var i = 0; i < pontos.length; i++) {
        pontos[i].className = (i === postAtivo) ? "current" : "";
    }
}

function moverPost(passo) {
    var total = publicacoes[redeAtual].length;
    direcao = (passo > 0) ? "next" : "previous";
    postAtivo = (postAtivo + passo + total) % total;
    desenharCarrossel();
}

function escolherRede(rede) {
    redeAtual = rede;
    postAtivo = 1;
    direcao = "";
    var botoes = document.getElementById("seletor").querySelectorAll("button");
    for (var i = 0; i < botoes.length; i++) {
        var selecionado = (botoes[i].getAttribute("data-rede") === rede);
        botoes[i].className = "social-button " + botoes[i].getAttribute("data-rede") + (selecionado ? " selected" : "");
        botoes[i].setAttribute("aria-pressed", selecionado);
    }
    desenharCarrossel();
}

function iniciarSocial() {
    var seletor = document.getElementById("seletor");
    for (var i = 0; i < redes.length; i++) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("data-rede", redes[i]);
        b.setAttribute("aria-label", "Show " + nomesRedes[redes[i]] + " posts");
        b.innerHTML = iconesRedes[redes[i]];
        b.addEventListener("click", function () { escolherRede(this.getAttribute("data-rede")); });
        seletor.appendChild(b);
    }
    document.getElementById("seta-ant").innerHTML = setaEsq;
    document.getElementById("seta-seg").innerHTML = seta;
    document.getElementById("seta-ant").addEventListener("click", function () { moverPost(-1); });
    document.getElementById("seta-seg").addEventListener("click", function () { moverPost(1); });

    var estado = document.getElementById("estado");
    for (var j = 0; j < 5; j++) {
        var p = document.createElement("button");
        p.type = "button";
        p.setAttribute("aria-label", "Go to post " + (j + 1));
        p.addEventListener("click", (function (n) {
            return function () { if (n !== postAtivo) { moverPost(n > postAtivo ? 1 : -1); postAtivo = n; desenharCarrossel(); } };
        })(j));
        estado.appendChild(p);
    }
    // clicar num cartão lateral move o carrossel
    var pista = document.getElementById("pista");
    pista.addEventListener("click", function (ev) {
        var cartao = ev.target.closest(".is-side");
        if (cartao) { moverPost(parseInt(cartao.getAttribute("data-offset"), 10)); }
    });
    pista.addEventListener("keydown", function (ev) {
        var cartao = ev.target.closest(".is-side");
        if (cartao && (ev.key === "Enter" || ev.key === " ")) {
            ev.preventDefault();
            moverPost(parseInt(cartao.getAttribute("data-offset"), 10));
        }
    });
    escolherRede("instagram");
}

// ---------- Activities: filtros (roda interativa + pílulas) e lista ----------
var categoriaAtual = null;
var categoriasRoda = ["Sports", "Culture", "Celebrations", "Physical Stands", "Games"];
var coresRoda = { "Culture": "#88AEFF", "Celebrations": "#C897F4", "Sports": "#FF8379", "Physical Stands": "#71C966", "Games": "#E2C069" };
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
        var texto = (cat === "Physical Stands")
            ? '<tspan x="' + p.x + '" dy="-0.45em">Physical</tspan><tspan x="' + p.x + '" dy="1.15em">Stands</tspan>'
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

// ---------- Pesquisa no header ----------
var itensPesquisa = [];

function construirPesquisa() {
    itensPesquisa = [
        { titulo: "Home", descricao: "Overview of the EUNICE Activities Portfolio.", tipo: "Page", href: "index.html", palavras: "home portfolio featured activities projects events" },
        { titulo: "Activities", descricao: "Browse courses, schools, workshops, mobility and research.", tipo: "Page", href: "activities.html", palavras: "activities courses schools workshops hackathons mobility research internships filters" },
        { titulo: "About", descricao: "Learn about the portfolio and the EUNICE alliance.", tipo: "Page", href: "about.html", palavras: "about eunice alliance portfolio purpose" },
        { titulo: "Latest from EUNICE", descricao: "Explore EUNICE updates across social media.", tipo: "Page", href: "about.html#latest-social", palavras: "social youtube instagram facebook linkedin latest contact" }
    ];
    for (var i = 1; i < categorias.length; i++) {
        itensPesquisa.push({ titulo: categorias[i], descricao: "Filter the activities portfolio by this category.", tipo: "Category", href: "activities.html?category=" + encodeURIComponent(categorias[i]), palavras: "category type filter " + categorias[i] });
    }
    for (var j = 0; j < atividades.length; j++) {
        var a = atividades[j];
        itensPesquisa.push({ titulo: a.titulo, descricao: a.categoria + " · " + a.local, tipo: "Activity", href: "activity.html#" + a.id, palavras: [a.categoria, a.local, a.anfitriao, a.data, a.descricao].join(" ") });
    }
}

function criarPesquisa(caixa) {
    if (!caixa) { return; }
    caixa.innerHTML = '<form class="pesquisa-form" role="search"><div class="campo"><span><img src="assets/9c199.svg" alt=""></span>' +
        '<input type="search" placeholder="Search activities..." aria-label="Search pages and activities"></div>' +
        '<div class="pesquisa-resultados" role="listbox" aria-label="Search results" hidden></div></form>';
    var form = caixa.querySelector("form");
    var campo = caixa.querySelector("input");
    var painel = caixa.querySelector(".pesquisa-resultados");
    var encontrados = [];

    function atualizar() {
        var q = campo.value.trim().toLowerCase();
        encontrados = [];
        if (q.length < 2) { painel.hidden = true; return; }
        for (var i = 0; i < itensPesquisa.length && encontrados.length < 6; i++) {
            var it = itensPesquisa[i];
            if ((it.titulo + " " + it.descricao + " " + it.tipo + " " + it.palavras).toLowerCase().indexOf(q) !== -1) { encontrados.push(it); }
        }
        var html = "";
        if (encontrados.length > 0) {
            html = '<div class="pesquisa-lista">';
            for (var j = 0; j < encontrados.length; j++) {
                var r = encontrados[j];
                html += '<a class="resultado" role="option" href="' + r.href + '"><div class="linha"><span class="t">' + r.titulo + '</span><span class="tipo">' + r.tipo + '</span></div><span class="d">' + r.descricao + '</span></a>';
            }
            html += "</div>";
        } else {
            html = '<div class="sem-pesquisa" role="status"><p>No results found</p><p>Try an activity name, category, format or page.</p></div>';
        }
        painel.innerHTML = html;
        painel.hidden = false;
    }

    campo.addEventListener("input", atualizar);
    campo.addEventListener("focus", atualizar);
    campo.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { painel.hidden = true; } });
    form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (encontrados.length > 0) { window.location.href = encontrados[0].href; }
    });
    document.addEventListener("click", function (ev) {
        if (!caixa.contains(ev.target)) { painel.hidden = true; }
    });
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

// ---------- Arranque: cada página só inicia o que tem ----------
window.addEventListener("load", function () {
    iniciarMenu();
    construirPesquisa();
    criarPesquisa(document.getElementById("pesquisa-desktop"));
    criarPesquisa(document.getElementById("pesquisa-movel"));
    if (document.getElementById("estatisticas")) { mostrarEstatisticas(); }
    if (document.getElementById("testemunhos")) { iniciarTestemunhos(); }
    if (document.getElementById("acordeao")) { iniciarAcordeao(); }
    if (document.getElementById("pista")) { iniciarSocial(); }
    if (document.getElementById("pilulas")) { iniciarFiltros(); }
    if (document.getElementById("relacionadas")) { mostrarDetalhe(); }
});

window.addEventListener("hashchange", function () {
    if (document.getElementById("relacionadas")) { mostrarDetalhe(); }
});



//DADOS DE CARDS PARA A PÁGINA ACTIVITIES

// Dados da Página Activities

var categorias = ["All", "Sports", "Culture", "Celebrations", "Physical Stands", "Games"];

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
        categoria: "Celebrations", 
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
        categoria: "Physical Stands", 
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
        categoria: "Celebrations", 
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
        categoria: "Physical Stands", 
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
        categoria: "Celebrations", 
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
        categoria: "Physical Stands", 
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
        categoria: "Celebrations", 
        data: "15 January 2026", 
        local: "Cartagena", 
        anfitriao: "UPCT", 
        imagem: "assets/atividade-16.jpg", 
        alt: "Winter lights" 
    }


    
];
document.addEventListener("DOMContentLoaded", function () {
    construirPesquisa();
    criarPesquisa(document.getElementById("pesquisa-desktop"));
    criarPesquisa(document.getElementById("pesquisa-movel"));

    if (document.getElementById("roda")) {
        iniciarFiltros();
    }
});

// ===== Ana  ===== 
// About: ligar o HTML aos ids que o carrossel social espera
(function () {
  var mapa = { "nets": "seletor", "posts": "pista", "p-prev": "seta-ant", "p-next": "seta-seg" };
  for (var velho in mapa) {
    var el = document.getElementById(velho);
    if (el) { el.id = mapa[velho]; }
  }
  var social = document.getElementById("latest-social");
  if (social && !document.getElementById("estado")) {
    var estado = document.createElement("div");
    estado.id = "estado";
    social.appendChild(estado);
  }
})();