const numeroWhatsApp = "5516996356605"; // coloque seu número

const produtos = document.querySelectorAll(".produto");

produtos.forEach(produto => {

    const nome = produto.querySelector("h2").innerText;
    const preco = produto.querySelector(".preco").innerText;
    const imagem = produto.querySelector("img").src;

    // Criar botão WhatsApp
    const botao = document.createElement("button");
    botao.classList.add("btn-whatsapp");
    botao.innerHTML = "📱 Comprar pelo WhatsApp";

    botao.addEventListener("click", () => {
        const mensagem = `Olá! Tenho interesse no produto:

🧶 ${nome}
💰 ${preco}
🖼️ ${imagem}

Pode me passar mais detalhes? 😊`;

        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, "_blank");
    });

    produto.appendChild(botao);
});