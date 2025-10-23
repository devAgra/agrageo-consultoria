document.getElementById("btnServicos").addEventListener("click", () => {
  document.getElementById("servicos").scrollIntoView({ behavior: "smooth" });
});

const detalhesServicos = {
  geologia:
    "Análises estratigráficas, petrografia e mapeamentos aplicados ao planejamento ambiental e obras civis.",
  geo:
    "Modelagem espacial, processamento de dados geográficos, geocodificação e geração de mapas temáticos.",
  topografia:
    "Levantamentos planialtimétricos precisos, GPS RTK e elaboração de plantas e perfis topográficos.",
  ambiental:
    "Estudos e relatórios ambientais, assessoria em licenciamento e projetos de mitigação de impactos."
};

document.querySelectorAll(".btnDetalhes").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tipo = btn.getAttribute("data-servico");
    alert(`📘 ${detalhesServicos[tipo]}`);
  });
});

document.getElementById("formContato").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  if (!nome || !email || !mensagem) {
    document.getElementById("msgEnvio").textContent =
      "⚠️ Preencha todos os campos.";
    document.getElementById("msgEnvio").style.color = "red";
    return;
  }

  document.getElementById("msgEnvio").textContent =
    "✅ Mensagem enviada com sucesso!";
  document.getElementById("msgEnvio").style.color = "green";
  e.target.reset();
});