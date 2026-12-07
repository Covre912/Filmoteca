// ============================================================
//  É AQUI QUE VOCÊ ATUALIZA O SITE. Edite, salve e dê commit.
// ============================================================

const SITE = {
  titulo: "Sessão da noite",
  // Nomes de quem dá nota. Use os mesmos nomes dentro de "notas" lá embaixo.
  pessoas: ["João", "Isabelly"],

  // Busca automática de sinopse, gênero, diretor, duração e pôster em português.
  // 1) Crie uma conta grátis em themoviedb.org
  // 2) Configurações > API > copie a "Chave da API" (ou o "Token de Leitura da API")
  // 3) Cole aqui embaixo. Se deixar vazio, o site usa só os textos escritos à mão.
  // Obs.: como o repositório é público, essa chave fica visível. A do TMDB só lê dados, então o risco é baixo.
  tmdbKey: "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmYzNlMzBjYTFiMTU0MWZmNmFjNDRhNGEyODA0MDkxZCIsIm5iZiI6MTc5NjY3OTg5Ni44OTMsInN1YiI6IjZiMTcyOGQ4OGM4N2RhNTg1NDgzZjAyZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.9H503zSLTEcjxgO-oskCAY5JnoY9wWSmyckUnjDmF4c",
};

// Os filmes que ela pode escolher agora.
// Só "titulo" e "ano" são obrigatórios: com a chave do TMDB, o resto vem sozinho.
// Qualquer campo escrito aqui tem prioridade sobre o que vem da busca automática.
// Campos: emoji, titulo, ano, genero, diretor, duracao, sinopse, onde (streaming), poster (link).
const EM_CARTAZ = [
  {
    titulo: "Lúcio Flávio, o Passageiro da Agonia",
    ano: 1977,
  },
  {
    titulo: "O Homem que Virou Suco",
    ano: 1980,
    sinopse: "A polícia de São Paulo comete um erro ao perseguir um poeta por acreditarem ser um homem que esfaqueou o próprio patrão.",
  },
  {
    titulo: "Morto Não Fala",
    ano: 2018,
  },
];

// Filmes já vistos. Quando assistirem um, mova-o de EM_CARTAZ para cá
// e preencha data, onde e notas (de 0.5 a 5, de meio em meio ponto).
// Exemplo:
//   { titulo: "Morto Não Fala", ano: 2018, data: "2026-12-20", onde: "Netflix",
//     notas: { "Eu": 4.5, "Amiga": 4 } },
const ASSISTIDOS = [
  { titulo: "A Substância", ano: 2018, data: "2026-11-17", onde: "Netflix",
    notas: { "João": 2, "Isabelly": 2 } },

  { titulo: "A Força dos Sentidos", ano: 1978, data: "2026-12-05", onde: "Pirata",
    notas: { "João": 3.5, "Isabelly": 3.5 } },

  { titulo: "O Dia que te Conheci", ano: 2023, data: "2026-12-06", onde: "Pirata",
    notas: { "João": 3, "Isabelly": 4 } },
];
