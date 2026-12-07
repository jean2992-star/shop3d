// =========================================================
// chat.js — Módulo de Atendimento & Respostas Prontas Shop3D
// =========================================================

const CHAT_PRODUCTS_INFO = [
  { keys: ["headset", "fone", "anc", "bluetooth", "audio"], name: "Headset Studio Pro X ANC Sem Fio Bluetooth", price: "R$ 129,90", discount: "-42%" },
  { keys: ["smartwatch", "relogio", "chrono", "amoled", "gps"], name: "Smartwatch Chrono V2 AMOLED GPS Esportivo", price: "R$ 89,90", discount: "-56%" },
  { keys: ["aspirador", "po", "portatil", "carro"], name: "Mini Aspirador De Pó Portátil Automotivo e Casa", price: "R$ 21,98", discount: "-63%" },
  { keys: ["camera", "re", "parking", "estacionamento"], name: "Câmera De Ré Parking Visão Noturna À Prova D'água", price: "R$ 25,90", discount: "-16%" },
  { keys: ["drone", "quadricoptero", "4k", "voo"], name: "Mini Drone Quadricóptero HD 4K Dobrável Wi-Fi", price: "R$ 149,90", discount: "-51%" },
  { keys: ["teclado", "mecanico", "gamer", "rgb", "switch"], name: "Teclado Mecânico Gamer RGB Compacto 65% Switch Blue", price: "R$ 159,90", discount: "-39%" },
  { keys: ["garrafa", "termica", "inox", "aerosteel"], name: "Garrafa Térmica AeroSteel 750ml Aço Inox", price: "R$ 49,90", discount: "-38%" },
  { keys: ["luminaria", "mesa", "led", "desk"], name: "Luminária Articulada Desk Pivot LED Mesa", price: "R$ 74,90", discount: "-48%" },
  { keys: ["caixa", "som", "bass", "ipx7"], name: "Caixa de Som Bluetooth Portátil Bass 360° IPX7", price: "R$ 109,90", discount: "-45%" },
  { keys: ["tenis", "running", "sapato", "corrida"], name: "Tênis Running Ultraleve Amortecimento Air", price: "R$ 119,90", discount: "-52%" },
  { keys: ["oculos", "sol", "polarizado", "uv400"], name: "Óculos de Sol Polarizado UV400 Armação Leve", price: "R$ 39,90", discount: "-60%" },
  { keys: ["fluido", "radiador", "galao", "aditivo"], name: "Fluido para Radiador Pronto Uso Rosa Alta Performance", price: "R$ 12,90", discount: "-57%" }
];

const READY_ANSWERS = [
  {
    triggers: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "tudo bem", "ajuda"],
    reply: "Olá! 👋 Bem-vindo ao suporte <strong>Shop3D</strong>. Posso informar preços, descontos, frete grátis, formas de pagamento ou explicar como girar os produtos em 360°!"
  },
  {
    triggers: ["3d", "girar", "zoom", "explodida", "cor", "variante", "visualizar"],
    reply: "🎮 <strong>Como usar o 3D:</strong> Clique em qualquer card da loja para abrir o modelo interativo. Arraste com o mouse para girar 360°, use o scroll para dar zoom, clique nos pontos numerados e troque as cores PBR ao vivo!"
  },
  {
    triggers: ["frete", "entrega", "prazo", "envio", "correios"],
    reply: "🚚 <strong>Frete Grátis:</strong> Todos os 12 produtos da Shop3D têm <strong>Frete Grátis</strong> para todo o Brasil com postagem em até 24h úteis após confirmação."
  },
  {
    triggers: ["desconto", "oferta", "promocao", "barato", "cupom"],
    reply: "🔥 <strong>Maiores ofertas de hoje:</strong><br>• Mini Aspirador Portátil: <strong>R$ 21,98 (-63%)</strong><br>• Óculos Polarizado UV400: <strong>R$ 39,90 (-60%)</strong><br>• Fluido Radiador 1L: <strong>R$ 12,90 (-57%)</strong>"
  },
  {
    triggers: ["pagamento", "pix", "cartao", "parcela", "boleto"],
    reply: "💳 Aceitamos <strong>PIX com aprovação imediata</strong>, cartão de crédito em até <strong>6x sem juros</strong> e boleto bancário."
  },
  {
    triggers: ["carrinho", "comprar", "finalizar", "pedido"],
    reply: "🛒 Para comprar, abra qualquer produto em 3D, escolha a cor desejada e clique em <strong>Adicionar Variante ao Carrinho</strong>. Depois é só abrir o ícone do carrinho no topo direito!"
  },
  {
    triggers: ["cg", "laboratorio", "tecnicas", "aplicacao", "three"],
    reply: "🔬 Quer testar iluminação Phong/PBR, Z-Buffer e Back-Face Culling? Clique em <strong>🔬 Técnicas CG</strong> no topo da página para abrir o laboratório técnico!"
  }
];

function normalizeChatText(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getReadyReply(userMessage) {
  const q = normalizeChatText(userMessage);

  // 1. Verifica se o cliente perguntou por algum dos 12 produtos
  const foundProduct = CHAT_PRODUCTS_INFO.find((prod) =>
    prod.keys.some((k) => q.includes(k))
  );
  if (foundProduct) {
    return `🛍️ <strong>${foundProduct.name}</strong><br>Preço promocional: <strong>${foundProduct.price}</strong> (${foundProduct.discount} OFF) com <strong>Frete Grátis</strong>.<br>Clique no card dele na vitrine para girar em 3D!`;
  }

  // 2. Verifica respostas prontas por intenção
  const matchedIntent = READY_ANSWERS.find((item) =>
    item.triggers.some((t) => q.includes(t))
  );
  if (matchedIntent) {
    return matchedIntent.reply;
  }

  // 3. Resposta padrão caso não reconheça a frase
  return "Não encontrei essa informação exata, mas posso te ajudar com: <strong>preços dos produtos</strong>, <strong>frete grátis</strong>, <strong>pagamento</strong>, <strong>ofertas</strong> ou <strong>visualização 3D</strong>. Escolha uma opção abaixo ou digite o nome do produto!";
}

function initShop3DChat() {
  const openBtn = document.getElementById("floatingChatBtn");
  const chatWidget = document.getElementById("chatWidget");
  const closeBtn = document.getElementById("closeChatBtn");
  const clearBtn = document.getElementById("clearChatBtn");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const unreadBadge = document.getElementById("chatUnreadBadge");

  if (!openBtn || !chatWidget || !chatMessages || !chatForm || !chatInput) return;

  const getTime = () =>
    new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  const initialMessages = [
    {
      sender: "bot",
      text: "Olá! 👋 Sou o assistente da <strong>Shop3D</strong>. Pergunte sobre qualquer produto, frete grátis, ofertas ou clique nos botões rápidos abaixo!",
      time: getTime()
    }
  ];

  let messages =
    JSON.parse(localStorage.getItem("shop3d_chat_history") || "null") || initialMessages;

  const renderMessages = () => {
    localStorage.setItem("shop3d_chat_history", JSON.stringify(messages));
    chatMessages.innerHTML = messages
      .map(
        (m) => `
        <div class="chat-msg ${m.sender}">
          <div>${m.text}</div>
          <span class="chat-msg-time">${m.time}</span>
        </div>
      `
      )
      .join("");
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const handleSend = (text) => {
    const clean = text.trim();
    if (!clean) return;

    messages.push({ sender: "user", text: clean, time: getTime() });
    renderMessages();

    setTimeout(() => {
      messages.push({ sender: "bot", text: getReadyReply(clean), time: getTime() });
      renderMessages();
    }, 300);
  };

  openBtn.addEventListener("click", () => {
    chatWidget.classList.toggle("hidden");
    if (!chatWidget.classList.contains("hidden")) {
      if (unreadBadge) unreadBadge.style.display = "none";
      renderMessages();
      chatInput.focus();
    }
  });

  closeBtn?.addEventListener("click", () => {
    chatWidget.classList.add("hidden");
  });

  clearBtn?.addEventListener("click", () => {
    messages = [
      {
        sender: "bot",
        text: "Conversa limpa! 🧹 Como posso ajudar você agora?",
        time: getTime()
      }
    ];
    renderMessages();
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSend(chatInput.value);
    chatInput.value = "";
  });

  document.querySelectorAll(".chat-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleSend(btn.dataset.msg || btn.textContent);
    });
  });

  renderMessages();
}

document.addEventListener("DOMContentLoaded", initShop3DChat);