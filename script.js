const supabaseClient = supabase.createClient(
  "https://mxuoewkkmdchwincmrqx.supabase.co",
  "sb_publishable_DVcz8bz7tMbT4FGpDy2wpQ_M_EUrEXj"
);

const form = document.getElementById("recipeForm");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaReceitas");

// carregar receitas
async function carregarReceitas() {
  const { data, error } = await supabaseClient
    .from("receitas")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.error(error);
    return;
  }

  lista.innerHTML = "";

  data.forEach((r) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${r.receita}</h3>
      <p><strong>Autor:</strong> ${r.nome}</p>
      <p><strong>Ingredientes:</strong> ${r.ingredientes}</p>
      <p><strong>Modo de preparo:</strong> ${r.preparo}</p>
    `;

    lista.appendChild(card);
  });
}

// enviar receita
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const receita = document.getElementById("receita").value.trim();
  const ingredientes = document.getElementById("ingredientes").value.trim();
  const preparo = document.getElementById("modoPreparo").value.trim();

  if (!nome || !receita || !ingredientes || !preparo) {
    mensagem.textContent = "Preencha todos os campos.";
    mensagem.className = "erro";
    return;
  }

  const { error } = await supabaseClient.from("receitas").insert([
    { nome, receita, ingredientes, preparo }
  ]);

  if (error) {
    mensagem.textContent = "Erro ao salvar.";
    mensagem.className = "erro";
    return;
  }

  mensagem.textContent = "Receita publicada com sucesso!";
  mensagem.className = "sucesso";

  form.reset();
  carregarReceitas();
});

// carregar ao abrir
carregarReceitas();