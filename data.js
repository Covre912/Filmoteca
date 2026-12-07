// ============================================================
//  É AQUI QUE VOCÊ ATUALIZA O SITE. Edite, salve e dê commit.
// ============================================================

const SITE = {
  titulo: "Sessão da noite",
  subtitulo: "Escolhe um dos três. Os outros esperam a próxima vez.",
  // Nomes de quem dá nota. Use os mesmos nomes dentro de "notas" lá embaixo.
  pessoas: ["Eu", "Amiga"],
};

// Os 3 filmes que ela pode escolher agora.
// "poster" é opcional (link de uma imagem). "onde" = onde dá pra assistir.
const EM_CARTAZ = [
  {
    titulo: "Parasita",
    ano: 2019,
    genero: "Suspense, drama",
    duracao: "2h12",
    onde: "Max",
    sinopse: "Uma família pobre vai se infiltrando, um por um, na casa de uma família rica.",
    poster: "",
  },
  {
    titulo: "Her",
    ano: 2013,
    genero: "Romance, ficção científica",
    duracao: "2h06",
    onde: "Aluguel",
    sinopse: "Um escritor solitário se apaixona pela voz do sistema operacional do seu celular.",
    poster: "",
  },
  {
    titulo: "Whiplash",
    ano: 2014,
    genero: "Drama, música",
    duracao: "1h47",
    onde: "Netflix",
    sinopse: "Um jovem baterista e um professor que não aceita nada menos que perfeito.",
    poster: "",
  },
];

// Os próximos da fila. Quando um filme de cima for assistido,
// mova o primeiro daqui para EM_CARTAZ e adicione outro aqui.
const RESERVA = [
  { titulo: "Questão de Tempo", ano: 2013, onde: "Prime Video" },
  { titulo: "Nomadland", ano: 2020, onde: "Disney+" },
];

// Filmes já vistos (o mais recente primeiro).
// data: "AAAA-MM-DD" | notas: de 0.5 a 5, de meio em meio ponto.
const ASSISTIDOS = [
  {
    titulo: "Clube da Luta",
    ano: 1999,
    data: "2026-11-28",
    onde: "Disney+",
    notas: { "Eu": 4.5, "Amiga": 4 },
  },
  {
    titulo: "Divertida Mente",
    ano: 2015,
    data: "2026-11-14",
    onde: "Disney+",
    notas: { "Eu": 5, "Amiga": 3.5 },
  },
];
