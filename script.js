  document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-chamado");
  const listaChamados = document.getElementById("lista-chamados");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const tipo = document.getElementById("tipo").value;
    const descricao = document.getElementById("descricao").value.trim();

    if (!titulo || !tipo || !descricao) {
      alert("Preencha todos os campos!");
      return;
    }

    const chamadoDiv = document.createElement("div");
    chamadoDiv.classList.add("chamado-item");

    chamadoDiv.innerHTML = `
      <h3 class="chamado-titulo">${titulo}</h3>
      <p class="chamado-tipo"><strong>Tipo:</strong> ${tipo}</p>
      <p class="chamado-descricao">${descricao}</p>
      <button class="btn-excluir">Excluir</button>
    `;

    listaChamados.appendChild(chamadoDiv);

    form.reset();

    const btnExcluir = chamadoDiv.querySelector(".btn-excluir");
    btnExcluir.addEventListener("click", () => {
      chamadoDiv.remove();
    });
  });
});

document.getElementById("form-chamado").addEventListener("submit", async (e) => {
  e.preventDefault();

  const chamado = {
    titulo: document.getElementById("titulo").value,
    tipo: document.getElementById("tipo").value,
    descricao: document.getElementById("descricao").value,
  };

  const resposta = await fetch("http://localhost:5000/api/chamados", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(chamado),
  });

  if (resposta.ok) {
    alert("Chamado registrado com sucesso!");
    document.getElementById("form-chamado").reset();
  } else {
    alert("Erro ao registrar chamado.");
  }
});

