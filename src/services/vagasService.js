
const API_URL = "/api/vagas.json";

// Busca todas as vagas
export async function buscarVagas() {
  const resposta = await fetch(API_URL);

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar as vagas.");
  }

  const vagas = await resposta.json();

  return vagas;
}

// Busca uma vaga específica pelo ID
export async function buscarVaga(id) {
  const vagas = await buscarVagas();

  return vagas.find((vaga) => vaga.id === Number(id));
}
