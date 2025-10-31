const form = document.getElementById("form-cadastro");
const tabela = document.querySelector("#tabela tbody");

// Carregar usuários salvos no LocalStorage
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

function atualizarTabela() {
  tabela.innerHTML = "";
  usuarios.forEach(u => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.nome}</td>
      <td>${u.email}</td>
      <td>${u.idade}</td>
    `;
    tabela.appendChild(tr);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const idade = document.getElementById("idade").value.trim();

  if (!nome || !email || !idade) {
    alert("Preencha todos os campos!");
    return;
  }

  const usuario = { nome, email, idade };
  usuarios.push(usuario);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  atualizarTabela();

  form.reset();
});

atualizarTabela();
