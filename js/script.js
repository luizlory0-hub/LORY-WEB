const numero = "5535997818462";

const formulario = document.getElementById("budget-form");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const servico = document.getElementById("servico").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !telefone || !servico || !mensagem) {
    alert("Preencha todos os campos.");
    return;
  }

  const texto =
`Olá! Vim pelo site da LORY WEB.

Nome: ${nome}
WhatsApp: ${telefone}
Serviço desejado: ${servico}

Detalhes do projeto:
${mensagem}

Gostaria de receber um orçamento.`;

  const link = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  window.open(link, "_blank");
});

const botao = document.getElementById("whatsapp");

if (botao) {
  botao.href = `https://wa.me/${numero}?text=${encodeURIComponent("Olá! Gostaria de conhecer os serviços da LORY WEB.")}`;
  botao.target = "_blank";
  botao.rel = "noopener noreferrer";
}

// ANIMACAO DE ENTRADA AO ROLAR A PAGINA
const elementos = document.querySelectorAll(
  ".services article, .project-card, .features-grid article, .steps div, .about, .budget"
);

elementos.forEach(elemento => elemento.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach(elemento => observador.observe(elemento));
} else {
  elementos.forEach(elemento => elemento.classList.add("visible"));
}
