import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// =========================================================
// 1. CATÁLOGO DE 12 PRODUTOS 3D COM VARIANTES & HOTSPOTS
// =========================================================
const PRODUCTS = [
  {
    id: "headset",
    name: "Headset Studio Pro X ANC Sem Fio Bluetooth",
    category: "audio",
    categoryLabel: "Áudio",
    emoji: "🎧",
    discount: "-42%",
    indicado: true,
    sold: "20mil+ Vendido(s)",
    rating: "4.9",
    price: 129.90,
    oldPrice: 224.00,
    specs: "Drivers 40mm • Cancelamento ativo de ruído • Bateria 45h • Almofadas viscoelásticas.",
    variants: [
      { sku: "HS-OR-01", name: "Laranja Solar", hex: "#ee4d2d", metalness: 0.25, roughness: 0.35, price: 129.90, oldPrice: 224.00 },
      { sku: "HS-BK-02", name: "Preto Fosco", hex: "#1f2937", metalness: 0.15, roughness: 0.72, price: 124.90, oldPrice: 219.00 },
      { sku: "HS-SV-03", name: "Prata Metálico", hex: "#cbd5e1", metalness: 0.85, roughness: 0.22, price: 139.90, oldPrice: 239.00 }
    ],
    hotspots: [
      { id: 1, pos: [0, 1.3, 0], cam: [0, 1.8, 3.2], title: "Arco Anatômico", text: "Haste superior articulada com ajuste micrométrico." },
      { id: 2, pos: [1.0, 0.15, 0.2], cam: [2.6, 0.6, 2.2], title: "Concha Acústica", text: "Câmara selada com isolamento de ruído externo." }
    ]
  },
  {
    id: "smartwatch",
    name: "Smartwatch Chrono V2 AMOLED GPS Esportivo",
    category: "relogios",
    categoryLabel: "Relógios",
    emoji: "⌚",
    discount: "-56%",
    indicado: true,
    sold: "9mil+ Vendido(s)",
    rating: "4.8",
    price: 89.90,
    oldPrice: 204.00,
    specs: "Caixa em liga leve • Tela AMOLED • Resistência 5 ATM • Sensores cardíacos 24h.",
    variants: [
      { sku: "SW-OR-10", name: "Edition Laranja", hex: "#f97316", metalness: 0.4, roughness: 0.3, price: 89.90, oldPrice: 204.00 },
      { sku: "SW-NV-11", name: "Azul Titânio", hex: "#1e3a8a", metalness: 0.75, roughness: 0.28, price: 94.90, oldPrice: 214.00 },
      { sku: "SW-GD-12", name: "Dourado", hex: "#d97706", metalness: 0.88, roughness: 0.2, price: 99.90, oldPrice: 229.00 }
    ],
    hotspots: [
      { id: 1, pos: [0, 0.25, 0.35], cam: [0.4, 1.2, 2.7], title: "Vidro Curvo 2.5D", text: "Revestimento oleofóbico com reflexo especular controlado." },
      { id: 2, pos: [0.7, 0.15, 0], cam: [2.4, 0.6, 1.8], title: "Coroa Giratória", text: "Navegação rápida pelos modos esportivos." }
    ]
  },
  {
    id: "aspirador",
    name: "Mini Aspirador De Pó Portátil Automotivo e Casa",
    category: "automoveis",
    categoryLabel: "Automóveis",
    emoji: "🧹",
    discount: "-63%",
    indicado: true,
    sold: "9mil+ Vendido(s)",
    rating: "4.7",
    price: 21.98,
    oldPrice: 59.40,
    specs: "Sucção ciclônica sem fio • Filtro HEPA lavável • Bico extensor para carro e teclado.",
    variants: [
      { sku: "AP-BK-01", name: "Preto Carbono", hex: "#1f2937", metalness: 0.3, roughness: 0.5, price: 21.98, oldPrice: 59.40 },
      { sku: "AP-OR-02", name: "Laranja Shop3D", hex: "#ee4d2d", metalness: 0.25, roughness: 0.4, price: 23.90, oldPrice: 62.00 }
    ],
    hotspots: [
      { id: 1, pos: [0.85, 0.1, 0], cam: [2.2, 0.7, 2.4], title: "Bocal Direcional", text: "Concentra o fluxo de ar para estofados e frestas." },
      { id: 2, pos: [-0.45, -0.45, 0], cam: [-1.8, -0.3, 2.5], title: "Empunhadura Ergonômica", text: "Bateria interna recarregável via USB-C." }
    ]
  },
  {
    id: "camera",
    name: "Câmera De Ré Parking Visão Noturna À Prova D'água",
    category: "automoveis",
    categoryLabel: "Acessórios para Veículos",
    emoji: "📷",
    discount: "-16%",
    indicado: true,
    sold: "9mil+ Vendido(s)",
    rating: "4.8",
    price: 25.90,
    oldPrice: 30.80,
    specs: "Lente grande angular 170° • 8 LEDs infravermelhos • Vedação IP68.",
    variants: [
      { sku: "CM-BK-01", name: "Preto Matte", hex: "#111827", metalness: 0.25, roughness: 0.55, price: 25.90, oldPrice: 30.80 },
      { sku: "CM-SV-02", name: "Cromado", hex: "#94a3b8", metalness: 0.85, roughness: 0.2, price: 28.90, oldPrice: 34.90 }
    ],
    hotspots: [
      { id: 1, pos: [0, 0.05, 0.55], cam: [1.3, 0.6, 2.4], title: "Lente Grande Angular", text: "Amplia o campo de visão traseiro sem ponto cego." },
      { id: 2, pos: [0, 0.65, -0.1], cam: [1.5, 1.5, 2.2], title: "Suporte Borboleta", text: "Fixação metálica com ajuste de inclinação." }
    ]
  },
  {
    id: "drone",
    name: "Mini Drone Quadricóptero HD 4K Dobrável Wi-Fi",
    category: "hobbies",
    categoryLabel: "Brinquedos e Hobbies",
    emoji: "🚁",
    discount: "-51%",
    indicado: true,
    sold: "6mil+ Vendido(s)",
    rating: "4.8",
    price: 149.90,
    oldPrice: 305.00,
    specs: "4 rotores estabilizados • Estabilização de altitude • Retorno automático.",
    variants: [
      { sku: "DR-GR-01", name: "Cinza Aero", hex: "#475569", metalness: 0.4, roughness: 0.35, price: 149.90, oldPrice: 305.00 },
      { sku: "DR-OR-02", name: "Laranja Resgate", hex: "#ee4d2d", metalness: 0.3, roughness: 0.35, price: 154.90, oldPrice: 315.00 }
    ],
    hotspots: [
      { id: 1, pos: [0.95, 0.25, 0.95], cam: [2.4, 1.4, 2.6], title: "Rotor de Alta Eficiência", text: "Hélices balanceadas para voo estável." },
      { id: 2, pos: [0, -0.1, 0.65], cam: [0.5, 0.4, 2.8], title: "Câmera Frontal Gimbal", text: "Transmissão FPV em tempo real." }
    ]
  },
  {
    id: "teclado",
    name: "Teclado Mecânico Gamer RGB Compacto 65% Switch Blue",
    category: "eletronicos",
    categoryLabel: "Celulares e Dispositivos",
    emoji: "⌨️",
    discount: "-39%",
    indicado: true,
    sold: "11mil+ Vendido(s)",
    rating: "4.9",
    price: 159.90,
    oldPrice: 262.00,
    specs: "Chassi reforçado • Anti-ghosting total • Cabo USB-C destacável.",
    variants: [
      { sku: "TC-OR-01", name: "Edição Laranja/Preto", hex: "#ee4d2d", metalness: 0.2, roughness: 0.45, price: 159.90, oldPrice: 262.00 },
      { sku: "TC-WH-02", name: "Branco Ártico", hex: "#e2e8f0", metalness: 0.15, roughness: 0.4, price: 164.90, oldPrice: 269.00 }
    ],
    hotspots: [
      { id: 1, pos: [-0.6, 0.2, 0.2], cam: [-1.4, 1.8, 2.6], title: "Keycaps Double-Shot", text: "Alta durabilidade sem desgaste das legendas." }
    ]
  },
  {
    id: "garrafa",
    name: "Garrafa Térmica AeroSteel 750ml Aço Inox",
    category: "esportes",
    categoryLabel: "Esportes e Lazer",
    emoji: "🧴",
    discount: "-38%",
    indicado: false,
    sold: "15mil+ Vendido(s)",
    rating: "4.9",
    price: 49.90,
    oldPrice: 80.50,
    specs: "Parede dupla a vácuo • Conserva 24h gelado e 12h quente • Tampa hermética.",
    variants: [
      { sku: "GT-OR-21", name: "Terracota", hex: "#ea580c", metalness: 0.35, roughness: 0.42, price: 49.90, oldPrice: 80.50 },
      { sku: "GT-IN-23", name: "Inox Escovado", hex: "#94a3b8", metalness: 0.9, roughness: 0.25, price: 54.90, oldPrice: 89.00 }
    ],
    hotspots: [
      { id: 1, pos: [0, 1.35, 0], cam: [1.4, 2.1, 2.3], title: "Tampa Antivazamento", text: "Vedação em silicone alimentar." }
    ]
  },
  {
    id: "luminaria",
    name: "Luminária Articulada Desk Pivot LED Mesa",
    category: "casa",
    categoryLabel: "Casa e Construção",
    emoji: "💡",
    discount: "-48%",
    indicado: true,
    sold: "7mil+ Vendido(s)",
    rating: "4.8",
    price: 74.90,
    oldPrice: 144.00,
    specs: "Braço articulado hierárquico • Base ponderada • Cúpula direcional.",
    variants: [
      { sku: "LM-OR-31", name: "Laranja Industrial", hex: "#ee4d2d", metalness: 0.3, roughness: 0.38, price: 74.90, oldPrice: 144.00 },
      { sku: "LM-BK-33", name: "Grafite", hex: "#334155", metalness: 0.65, roughness: 0.3, price: 79.90, oldPrice: 152.00 }
    ],
    hotspots: [
      { id: 1, pos: [0.1, 0.2, 0], cam: [2.2, 0.6, 2.4], title: "Junta Articulada", text: "Grafo hierárquico com rotação suave." }
    ]
  },
  {
    id: "caixa_som",
    name: "Caixa de Som Bluetooth Portátil Bass 360° IPX7",
    category: "audio",
    categoryLabel: "Áudio",
    emoji: "🔊",
    discount: "-45%",
    indicado: true,
    sold: "14mil+ Vendido(s)",
    rating: "4.9",
    price: 109.90,
    oldPrice: 199.90,
    specs: "Radiadores passivos duplos • Som 360 graus • Bateria 18h.",
    variants: [
      { sku: "CS-OR-01", name: "Laranja Vibrante", hex: "#ee4d2d", metalness: 0.2, roughness: 0.55, price: 109.90, oldPrice: 199.90 },
      { sku: "CS-BL-02", name: "Azul Oceano", hex: "#0284c7", metalness: 0.2, roughness: 0.55, price: 109.90, oldPrice: 199.90 }
    ],
    hotspots: [
      { id: 1, pos: [0, 0.85, 0], cam: [1.5, 1.6, 2.5], title: "Radiador Passivo Superior", text: "Reforço de graves profundos." }
    ]
  },
  {
    id: "tenis",
    name: "Tênis Running Ultraleve Amortecimento Air",
    category: "calcados",
    categoryLabel: "Sapatos Masculinos",
    emoji: "👟",
    discount: "-52%",
    indicado: true,
    sold: "18mil+ Vendido(s)",
    rating: "4.8",
    price: 119.90,
    oldPrice: 249.90,
    specs: "Solado em EVA expandido • Cabedal respirável • Alta absorção de impacto.",
    variants: [
      { sku: "TN-OR-01", name: "Laranja Performance", hex: "#ee4d2d", metalness: 0.1, roughness: 0.65, price: 119.90, oldPrice: 249.90 },
      { sku: "TN-BK-02", name: "All Black", hex: "#18181b", metalness: 0.1, roughness: 0.7, price: 119.90, oldPrice: 249.90 }
    ],
    hotspots: [
      { id: 1, pos: [0, -0.35, 0], cam: [1.8, 0.4, 2.5], title: "Entressola Amortecedora", text: "Distribui o impacto a cada passada." }
    ]
  },
  {
    id: "oculos",
    name: "Óculos de Sol Polarizado UV400 Armação Leve",
    category: "moda",
    categoryLabel: "Acessórios de Moda",
    emoji: "🕶️",
    discount: "-60%",
    indicado: false,
    sold: "8mil+ Vendido(s)",
    rating: "4.7",
    price: 39.90,
    oldPrice: 99.90,
    specs: "Lentes polarizadas com proteção UV400 • Dobradiças reforçadas.",
    variants: [
      { sku: "OC-BK-01", name: "Preto Clássico", hex: "#1e293b", metalness: 0.35, roughness: 0.25, price: 39.90, oldPrice: 99.90 },
      { sku: "OC-GD-02", name: "Âmbar Dourado", hex: "#b45309", metalness: 0.6, roughness: 0.25, price: 44.90, oldPrice: 109.90 }
    ],
    hotspots: [
      { id: 1, pos: [-0.45, 0.1, 0.3], cam: [0.8, 0.6, 2.5], title: "Lente Polarizada", text: "Bloqueia reflexos horizontais intensos." }
    ]
  },
  {
    id: "galao",
    name: "Fluido para Radiador Pronto Uso Rosa Alta Performance",
    category: "automoveis",
    categoryLabel: "Automóveis",
    emoji: "🧴",
    discount: "-57%",
    indicado: true,
    sold: "10mil+ Vendido(s)",
    rating: "4.9",
    price: 12.90,
    oldPrice: 29.90,
    specs: "Aditivo orgânico anticorrosivo • Pronto para uso • Protege contra superaquecimento.",
    variants: [
      { sku: "FL-PK-01", name: "Rosa Orgânico 1L", hex: "#ec4899", metalness: 0.1, roughness: 0.35, price: 12.90, oldPrice: 29.90 },
      { sku: "FL-GR-02", name: "Verde Sintético 1L", hex: "#10b981", metalness: 0.1, roughness: 0.35, price: 13.90, oldPrice: 31.90 }
    ],
    hotspots: [
      { id: 1, pos: [0, 0.9, 0], cam: [1.5, 1.5, 2.4], title: "Tampa com Lacre", text: "Segurança no transporte e dosagem." }
    ]
  }
];

// =========================================================
// 2. AUTENTICAÇÃO COM CONTA GOOGLE (+ PERSISTÊNCIA OPCIONAL)
// =========================================================
const GOOGLE_CLIENT_ID = "";
const AUTH_API_URL = "http://localhost:3000/api/auth/login";

function parseJwtPayload(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
}

async function persistUserLogin(userObj) {
  try {
    const res = await fetch(AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userObj)
    });
    if (res.ok) {
      const data = await res.json();
      return data.user || userObj;
    }
  } catch {
    // Sem back-end ativo na porta 3000: mantém sessão local
  }
  return userObj;
}

function initGoogleAuth() {
  const authArea = document.getElementById("authArea");
  const loginModal = document.getElementById("loginModal");
  const closeLoginBtn = document.getElementById("closeLoginModalBtn");
  const quickGoogleBtn = document.getElementById("googleQuickLoginBtn");
  const customForm = document.getElementById("customGoogleForm");

  let currentUser = JSON.parse(localStorage.getItem("shop3d_user") || "null");

  const renderAuthHeader = () => {
    if (!authArea) return;
    if (!currentUser) {
      authArea.innerHTML = `<button type="button" id="openLoginBtn" class="sp-login-trigger">Conectar</button>`;
      document.getElementById("openLoginBtn")?.addEventListener("click", () => {
        loginModal?.classList.remove("hidden");
      });
    } else {
      const initial = (currentUser.name || "U").charAt(0).toUpperCase();
      const avatarHtml = currentUser.picture
        ? `<img src="${currentUser.picture}" alt="${currentUser.name}" />`
        : initial;

      authArea.innerHTML = `
        <span class="sp-user-badge" title="${currentUser.email}">
          <span class="sp-user-avatar">${avatarHtml}</span>
          <span>${currentUser.handle}</span>
        </span>
        <button type="button" id="logoutBtn" class="sp-logout-btn">Sair</button>
      `;

      document.getElementById("logoutBtn")?.addEventListener("click", () => {
        currentUser = null;
        localStorage.removeItem("shop3d_user");
        renderAuthHeader();
      });
    }
  };

  const completeLoginAndReturn = async (userObj) => {
    const savedUser = await persistUserLogin(userObj);
    currentUser = savedUser;
    localStorage.setItem("shop3d_user", JSON.stringify(currentUser));
    loginModal?.classList.add("hidden");
    renderAuthHeader();
  };

  if (GOOGLE_CLIENT_ID && window.google?.accounts?.id) {
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        const data = parseJwtPayload(response.credential);
        completeLoginAndReturn({
          name: data.name,
          email: data.email,
          handle: data.email.split("@")[0],
          picture: data.picture,
          provider: "google"
        });
      }
    });
    window.google.accounts.id.renderButton(document.getElementById("googleButtonContainer"), {
      theme: "outline",
      size: "large",
      width: 340
    });
  }

  quickGoogleBtn?.addEventListener("click", () => {
    const name = document.getElementById("googleNameInput")?.value.trim() || "";
    const email = document.getElementById("googleEmailInput")?.value.trim() || "";
    if (!name || !email) {
      alert("Preencha seu nome e e-mail para continuar.");
      return;
    }
    completeLoginAndReturn({
      name,
      email,
      handle: email.split("@")[0],
      picture: "",
      provider: "google-quick"
    });
  });

  customForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("googleNameInput")?.value.trim() || "";
    const email = document.getElementById("googleEmailInput")?.value.trim() || "";
    if (!name || !email) return;
    completeLoginAndReturn({
      name,
      email,
      handle: email.split("@")[0],
      picture: "",
      provider: "google-custom"
    });
  });

  closeLoginBtn?.addEventListener("click", () => loginModal?.classList.add("hidden"));
  renderAuthHeader();
}

// =========================================================
// 3. TEXTURA PROCEDURAL & CONSTRUTOR 3D DOS 12 PRODUTOS
// =========================================================
function createProceduralTexture(accentHex = "#ee4d2d") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "rgba(0,0,0,0.08)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 256; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 114, 256, 28);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 15px sans-serif";
  ctx.fillText("SHOP3D • ORIGINAL", 34, 133);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildProductGroup(productId, variant) {
  const root = new THREE.Group();
  const texture = createProceduralTexture(variant.hex);

  const primaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(variant.hex),
    metalness: variant.metalness,
    roughness: variant.roughness,
    map: texture
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.25, roughness: 0.6 });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.7, roughness: 0.2 });

  const addPart = (mesh, offset = [0, 0, 0], isPrimary = false) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.basePos = mesh.position.clone();
    mesh.userData.explodeOffset = new THREE.Vector3(...offset);
    mesh.userData.isPrimary = isPrimary;
    root.add(mesh);
    return mesh;
  };

  switch (productId) {
    case "headset": {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.11, 20, 48, Math.PI), primaryMat);
      band.position.set(0, 0.35, 0);
      addPart(band, [0, 0.65, 0], true);
      const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 32), primaryMat);
      cupL.rotation.z = Math.PI / 2;
      cupL.position.set(-0.98, 0.15, 0);
      addPart(cupL, [-0.55, 0, 0], true);
      const padL = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.11, 16, 32), darkMat);
      padL.rotation.y = Math.PI / 2;
      padL.position.set(-0.82, 0.15, 0);
      addPart(padL, [-0.25, 0, 0]);
      const cupR = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 32), primaryMat);
      cupR.rotation.z = Math.PI / 2;
      cupR.position.set(0.98, 0.15, 0);
      addPart(cupR, [0.55, 0, 0], true);
      const padR = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.11, 16, 32), darkMat);
      padR.rotation.y = Math.PI / 2;
      padR.position.set(0.82, 0.15, 0);
      addPart(padR, [0.25, 0, 0]);
      break;
    }
    case "smartwatch": {
      addPart(new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.35, 0.34), primaryMat), [0, 0, 0], true);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.15, 0.06), darkMat);
      screen.position.set(0, 0, 0.18);
      addPart(screen, [0, 0, 0.45]);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 20), lightMat);
      crown.rotation.z = Math.PI / 2;
      crown.position.set(0.65, 0.2, 0);
      addPart(crown, [0.35, 0, 0]);
      const strapTop = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.9, 0.12), darkMat);
      strapTop.position.set(0, 1.05, -0.05);
      addPart(strapTop, [0, 0.45, 0]);
      const strapBot = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.9, 0.12), darkMat);
      strapBot.position.set(0, -1.05, -0.05);
      addPart(strapBot, [0, -0.45, 0]);
      break;
    }
    case "aspirador": {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.25, 28), primaryMat);
      body.rotation.z = Math.PI / 2;
      addPart(body, [0, 0, 0], true);
      const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.75, 24), darkMat);
      nozzle.rotation.z = -Math.PI / 2;
      nozzle.position.set(0.95, 0, 0);
      addPart(nozzle, [0.55, 0, 0]);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.72, 0.24), darkMat);
      handle.position.set(-0.35, -0.48, 0);
      handle.rotation.z = 0.28;
      addPart(handle, [-0.2, -0.35, 0]);
      break;
    }
    case "camera": {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), primaryMat);
      addPart(cube, [0, 0, 0], true);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.35, 28), darkMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(0, 0, 0.5);
      addPart(lens, [0, 0, 0.45]);
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.45), lightMat);
      bracket.position.set(0, 0.52, -0.1);
      addPart(bracket, [0, 0.45, 0]);
      break;
    }
    case "drone": {
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 1.25), primaryMat);
      addPart(core, [0, 0, 0], true);
      const cam = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), darkMat);
      cam.position.set(0, -0.05, 0.66);
      addPart(cam, [0, -0.15, 0.4]);
      const coords = [[-0.95, 0.2, 0.85], [0.95, 0.2, 0.85], [-0.95, 0.2, -0.85], [0.95, 0.2, -0.85]];
      coords.forEach(([x, y, z]) => {
        const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 24), lightMat);
        rotor.position.set(x, y, z);
        addPart(rotor, [x * 0.4, 0.35, z * 0.4]);
      });
      break;
    }
    case "teclado": {
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 0.95), darkMat);
      base.rotation.x = 0.15;
      addPart(base, [0, -0.15, 0]);
      const keys = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 0.78), primaryMat);
      keys.position.set(0, 0.12, 0);
      keys.rotation.x = 0.15;
      addPart(keys, [0, 0.35, 0], true);
      break;
    }
    case "caixa_som": {
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.75, 32), primaryMat);
      addPart(cyl, [0, 0, 0], true);
      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.14, 32), darkMat);
      topCap.position.set(0, 0.92, 0);
      addPart(topCap, [0, 0.4, 0]);
      const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.14, 32), darkMat);
      botCap.position.set(0, -0.92, 0);
      addPart(botCap, [0, -0.4, 0]);
      break;
    }
    case "tenis": {
      const sole = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.28, 0.72), lightMat);
      sole.position.set(0, -0.35, 0);
      addPart(sole, [0, -0.3, 0]);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.52, 0.64), primaryMat);
      upper.position.set(-0.1, 0.02, 0);
      addPart(upper, [0, 0.25, 0], true);
      break;
    }
    case "oculos": {
      const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.48, 0.08), darkMat);
      lensL.position.set(-0.48, 0.1, 0.3);
      addPart(lensL, [-0.25, 0, 0.35]);
      const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.48, 0.08), darkMat);
      lensR.position.set(0.48, 0.1, 0.3);
      addPart(lensR, [0.25, 0, 0.35]);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 0.1), primaryMat);
      bridge.position.set(0, 0.28, 0.3);
      addPart(bridge, [0, 0.2, 0.2], true);
      break;
    }
    case "garrafa":
    case "galao": {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.85, 36), primaryMat);
      body.position.set(0, -0.1, 0);
      addPart(body, [0, -0.15, 0], true);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.54, 0.28, 36), lightMat);
      collar.position.set(0, 0.95, 0);
      addPart(collar, [0, 0.25, 0]);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.34, 36), darkMat);
      cap.position.set(0, 1.24, 0);
      addPart(cap, [0, 0.6, 0]);
      break;
    }
    default: {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 0.22, 32), darkMat);
      base.position.set(0, -1.05, 0);
      addPart(base, [0, -0.35, 0]);
      const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.25, 20), primaryMat);
      arm1.position.set(-0.15, -0.35, 0);
      arm1.rotation.z = 0.22;
      addPart(arm1, [-0.2, 0, 0], true);
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), lightMat);
      joint.position.set(-0.28, 0.28, 0);
      addPart(joint, [0, 0.15, 0]);
      const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.15, 20), primaryMat);
      arm2.position.set(0.18, 0.72, 0);
      arm2.rotation.z = -0.65;
      addPart(arm2, [0.25, 0.35, 0], true);
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.6, 28, 1, true), primaryMat);
      shade.position.set(0.72, 1.05, 0);
      shade.rotation.z = -0.7;
      addPart(shade, [0.45, 0.55, 0], true);
    }
  }

  return root;
}

// =========================================================
// 4. HELPER DE VIEWPORT THREE.JS
// =========================================================
function createThreeViewport(container, { enableShadows = true, showFloor = true } = {}) {
  const scene = new THREE.Scene();
  const width = container.clientWidth || 480;
  const height = container.clientHeight || 360;

  const perspCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  perspCamera.position.set(0, 1.1, 4.1);

  const aspect = width / height;
  const frustumSize = 3.6;
  const orthoCamera = new THREE.OrthographicCamera(
    (-frustumSize * aspect) / 2,
    (frustumSize * aspect) / 2,
    frustumSize / 2,
    -frustumSize / 2,
    0.1,
    100
  );
  orthoCamera.position.copy(perspCamera.position);

  let activeCamera = perspCamera;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = enableShadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(activeCamera, renderer.domElement);
  controls.enableDamping = true;
  controls.minDistance = 2.0;
  controls.maxDistance = 8.0;
  controls.maxPolarAngle = Math.PI * 0.62;

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.6);
  dirLight.position.set(2.8, 3.8, 2.5);
  dirLight.castShadow = enableShadows;
  dirLight.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0xffedd5, 0.5);
  fillLight.position.set(-2.5, 1.2, -2.0);
  scene.add(fillLight);

  if (showFloor) {
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.6, 48),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.25;
    floor.receiveShadow = true;
    scene.add(floor);
  }

  window.addEventListener("resize", () => {
    if (!container.clientWidth || !container.clientHeight) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    const asp = w / h;
    perspCamera.aspect = asp;
    perspCamera.updateProjectionMatrix();
    orthoCamera.left = (-frustumSize * asp) / 2;
    orthoCamera.right = (frustumSize * asp) / 2;
    orthoCamera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  return {
    scene,
    renderer,
    controls,
    getCamera: () => activeCamera,
    setOrthographic: (useOrtho) => {
      const prevPos = activeCamera.position.clone();
      activeCamera = useOrtho ? orthoCamera : perspCamera;
      activeCamera.position.copy(prevPos);
      controls.object = activeCamera;
      controls.update();
    },
    ambientLight,
    dirLight
  };
}

// =========================================================
// 5. LÓGICA DA VITRINE PRINCIPAL (index.html)
// =========================================================
function initShopeeHome() {
  initGoogleAuth();

  let cart = JSON.parse(localStorage.getItem("shop3d_cart") || "[]");
  let activeProduct = PRODUCTS[0];
  let activeVarIdx = 0;
  let autoRotate = true;
  let exploded = false;
  let targetCamPos = null;

  const heroContainer = document.getElementById("heroCanvasContainer");
  let heroProdIndex = 0;
  let heroModel = null;
  let heroVp = null;

  const setRandomHeroProduct = (forceNext = true) => {
    if (forceNext && PRODUCTS.length > 1) {
      let nextIdx = heroProdIndex;
      while (nextIdx === heroProdIndex) {
        nextIdx = Math.floor(Math.random() * PRODUCTS.length);
      }
      heroProdIndex = nextIdx;
    }

    const prod = PRODUCTS[heroProdIndex];
    const mainVar = prod.variants[0];

    document.getElementById("heroProdTitle").textContent = prod.name;
    document.getElementById("heroProdSpecs").textContent = prod.specs;
    document.getElementById("heroProdOldPrice").textContent = `R$ ${mainVar.oldPrice.toFixed(2).replace(".", ",")}`;
    document.getElementById("heroProdPrice").textContent = `R$ ${mainVar.price.toFixed(2).replace(".", ",")}`;
    document.getElementById("heroProdDiscount").textContent = prod.discount;
    document.getElementById("heroStageCaption").textContent = `${prod.name.split(" ").slice(0, 4).join(" ")} — ${mainVar.name}`;

    const bar = document.getElementById("heroProgressBar");
    if (bar) {
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "heroTimer5s 5s linear infinite";
    }

    if (heroVp) {
      if (heroModel) heroVp.scene.remove(heroModel);
      heroModel = buildProductGroup(prod.id, mainVar);
      heroVp.scene.add(heroModel);
    }
  };

  if (heroContainer) {
    heroVp = createThreeViewport(heroContainer, { enableShadows: true, showFloor: true });
    heroVp.getCamera().position.set(0, 1.05, 3.7);
    setRandomHeroProduct(false);

    const animateHeroStage = () => {
      requestAnimationFrame(animateHeroStage);
      if (heroModel) {
        heroModel.rotation.y += 0.01;
      }
      heroVp.controls.update();
      heroVp.renderer.render(heroVp.scene, heroVp.getCamera());
    };
    animateHeroStage();

    let heroAutoInterval = setInterval(() => setRandomHeroProduct(true), 5000);

    document.getElementById("heroNextRandomBtn")?.addEventListener("click", () => {
      clearInterval(heroAutoInterval);
      setRandomHeroProduct(true);
      heroAutoInterval = setInterval(() => setRandomHeroProduct(true), 5000);
    });

    const inspectCurrentHero = () => openProductModal(PRODUCTS[heroProdIndex].id);
    document.getElementById("heroInspectBtn")?.addEventListener("click", inspectCurrentHero);
    document.getElementById("heroStageInspectBtn")?.addEventListener("click", inspectCurrentHero);
  }

  const renderCard = (p) => `
    <article class="sp-prod-card" data-id="${p.id}">
      <div class="sp-prod-img-box">
        <span class="sp-3d-tag">3D</span>
        <span class="sp-disc-badge">${p.discount}</span>
        <span class="sp-prod-emoji">${p.emoji}</span>
        <span class="sp-play-badge">▶</span>
      </div>
      <div class="sp-prod-body">
        <div class="sp-prod-title">
          ${p.indicado ? `<span class="sp-indicado-tag">Indicado</span>` : ""}
          ${p.name}
        </div>
        <div class="sp-prod-footer">
          <span class="sp-prod-price">R$ ${p.price.toFixed(2).replace(".", ",")}</span>
          <span class="sp-prod-sold">${p.sold}</span>
        </div>
      </div>
    </article>
  `;

  const normalizeText = (str) =>
    (str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const highlightsRow = document.getElementById("highlightsRow");
  const discoverGrid = document.getElementById("discoverGrid");
  const discoverCounter = document.getElementById("discoverCounter");
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const trendButtons = document.querySelectorAll(".trend-link");

  const setActiveTrendButton = (queryValue) => {
    const normQ = normalizeText((queryValue || "").trim());
    trendButtons.forEach((btn) => {
      const btnQ = normalizeText((btn.dataset.q || "").trim());
      btn.classList.toggle("active", btnQ === normQ);
    });
  };

  const scrollToDiscover = () => {
    document.getElementById("descobertas")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderLists = (searchQuery = "") => {
    const q = normalizeText((searchQuery || "").trim());
    const filtered = PRODUCTS.filter((p) => {
      if (!q) return true;
      return (
        normalizeText(p.name).includes(q) ||
        normalizeText(p.categoryLabel).includes(q) ||
        normalizeText(p.category).includes(q) ||
        normalizeText(p.specs).includes(q) ||
        p.variants.some(
          (v) =>
            normalizeText(v.name).includes(q) ||
            normalizeText(v.sku).includes(q)
        )
      );
    });

    if (highlightsRow) {
      highlightsRow.innerHTML = PRODUCTS.slice(0, 6).map(renderCard).join("");
    }

    if (!discoverGrid) return;

    if (!filtered.length) {
      discoverGrid.innerHTML = `
        <div style="grid-column: 1 / -1; background:#fff; padding:24px; text-align:center; border:1px solid #e5e7eb; border-radius:6px;">
          <p style="color:#555; margin-bottom:10px;">Nenhum produto encontrado para <strong>"${searchQuery}"</strong>.</p>
          <button type="button" id="resetFilterEmptyBtn" class="btn-primary">Ver Todos os Produtos</button>
        </div>
      `;
      if (discoverCounter) discoverCounter.textContent = "0 produto(s) encontrado(s)";
      document.getElementById("resetFilterEmptyBtn")?.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        setActiveTrendButton("");
        renderLists("");
      });
    } else {
      discoverGrid.innerHTML = filtered.map(renderCard).join("");
      if (discoverCounter) {
        discoverCounter.textContent = q
          ? `${filtered.length} produto(s) encontrado(s) para "${searchQuery.trim()}"`
          : `${filtered.length} produto(s) com visualização 3D`;
      }
    }

    document.querySelectorAll(".sp-prod-card").forEach((card) => {
      card.addEventListener("click", () => openProductModal(card.dataset.id));
    });
  };

  renderLists(searchInput ? searchInput.value : "");

  trendButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const query = btn.dataset.q || "";
      if (searchInput) searchInput.value = query;
      setActiveTrendButton(query);
      renderLists(query);
      scrollToDiscover();
    });
  });

  document.getElementById("verTudoBtn")?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    setActiveTrendButton("");
    renderLists("");
    scrollToDiscover();
  });

  searchBtn?.addEventListener("click", () => {
    const val = searchInput ? searchInput.value : "";
    setActiveTrendButton(val);
    renderLists(val);
    scrollToDiscover();
  });

  searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setActiveTrendButton(searchInput.value);
      renderLists(searchInput.value);
      scrollToDiscover();
    } else if (e.key === "Escape") {
      searchInput.value = "";
      setActiveTrendButton("");
      renderLists("");
    }
  });

  searchInput?.addEventListener("input", (e) => {
    setActiveTrendButton(e.target.value);
    renderLists(e.target.value);
  });

  // --- Modal 3D Three.js com Hotspots Projetados ---
  const modalEl = document.getElementById("productModal");
  const modalContainer = document.getElementById("modalCanvasContainer");
  const hotspotsLayer = document.getElementById("hotspotsLayer");
  let vp = null;
  let currentModel = null;

  function renderHotspotsPins() {
    hotspotsLayer.innerHTML = activeProduct.hotspots
      .map((h) => `<button type="button" class="hotspot-pin" data-hid="${h.id}">${h.id}</button>`)
      .join("");

    hotspotsLayer.querySelectorAll(".hotspot-pin").forEach((pin) => {
      pin.addEventListener("click", () => {
        const hs = activeProduct.hotspots.find((item) => item.id === Number(pin.dataset.hid));
        if (!hs) return;
        autoRotate = false;
        document.getElementById("toggleRotateBtn")?.classList.remove("active");
        targetCamPos = new THREE.Vector3(...hs.cam);
        document.getElementById("hotspotInfoBox").innerHTML = `<strong>📍 ${hs.title}:</strong> ${hs.text}`;
      });
    });
  }

  function updateHotspotsScreenPositions() {
    if (!vp || modalEl?.classList.contains("hidden")) return;
    const cam = vp.getCamera();
    const w = modalContainer.clientWidth;
    const h = modalContainer.clientHeight;
    activeProduct.hotspots.forEach((hs) => {
      const pin = hotspotsLayer.querySelector(`[data-hid="${hs.id}"]`);
      if (!pin) return;
      const vec = new THREE.Vector3(...hs.pos).project(cam);
      pin.style.left = `${(vec.x * 0.5 + 0.5) * w}px`;
      pin.style.top = `${(-vec.y * 0.5 + 0.5) * h}px`;
    });
  }

  function rebuildModalModel() {
    if (!vp) return;
    if (currentModel) vp.scene.remove(currentModel);
    currentModel = buildProductGroup(activeProduct.id, activeProduct.variants[activeVarIdx]);
    vp.scene.add(currentModel);
  }

  function syncModal() {
    const v = activeProduct.variants[activeVarIdx];
    document.getElementById("modalCategory").textContent = activeProduct.categoryLabel;
    document.getElementById("modalTitle").textContent = activeProduct.name;
    document.getElementById("modalRating").textContent = `★★★★★ ${activeProduct.rating}`;
    document.getElementById("modalSold").textContent = activeProduct.sold;
    document.getElementById("modalSku").textContent = `SKU: ${v.sku}`;
    document.getElementById("modalOldPrice").textContent = `R$ ${v.oldPrice.toFixed(2).replace(".", ",")}`;
    document.getElementById("modalPrice").textContent = `R$ ${v.price.toFixed(2).replace(".", ",")}`;
    document.getElementById("modalDiscount").textContent = activeProduct.discount;
    document.getElementById("modalSpecs").textContent = activeProduct.specs;
    document.getElementById("openInLabLink").href = `aplicacao.html?produto=${activeProduct.id}`;

    const sw = document.getElementById("variantSwatches");
    sw.innerHTML = activeProduct.variants
      .map(
        (vr, idx) => `
      <button type="button" class="swatch-btn ${idx === activeVarIdx ? "active" : ""}" data-idx="${idx}">
        <span class="swatch-dot" style="background:${vr.hex}"></span>${vr.name}
      </button>
    `
      )
      .join("");

    sw.querySelectorAll(".swatch-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeVarIdx = Number(b.dataset.idx);
        syncModal();
        rebuildModalModel();
      });
    });
  }

  function openProductModal(id) {
    activeProduct = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    activeVarIdx = 0;
    exploded = false;
    autoRotate = true;
    targetCamPos = null;
    document.getElementById("toggleRotateBtn")?.classList.add("active");
    document.getElementById("toggleExplodeBtn")?.classList.remove("active");
    document.getElementById("hotspotInfoBox").innerHTML =
      `<strong>💡 Dica de Inspeção 3D:</strong> Clique nos marcadores numerados sobre o produto para aproximar a câmera e ver especificações técnicas.`;

    modalEl.classList.remove("hidden");
    if (!vp) {
      vp = createThreeViewport(modalContainer);
      const loop = () => {
        requestAnimationFrame(loop);
        if (modalEl.classList.contains("hidden") || !currentModel) return;
        if (autoRotate) currentModel.rotation.y += 0.008;
        currentModel.children.forEach((part) => {
          const target = part.userData.basePos.clone().addScaledVector(part.userData.explodeOffset, exploded ? 1 : 0);
          part.position.lerp(target, 0.12);
        });
        if (targetCamPos) {
          vp.getCamera().position.lerp(targetCamPos, 0.08);
          if (vp.getCamera().position.distanceTo(targetCamPos) < 0.05) targetCamPos = null;
        }
        vp.controls.update();
        vp.renderer.render(vp.scene, vp.getCamera());
        updateHotspotsScreenPositions();
      };
      loop();
    }
    vp.getCamera().position.set(0, 1.1, 4.1);
    vp.controls.target.set(0, 0, 0);
    syncModal();
    rebuildModalModel();
    renderHotspotsPins();
  }

  document.getElementById("closeModalBtn")?.addEventListener("click", () => modalEl.classList.add("hidden"));
  document.getElementById("toggleRotateBtn")?.addEventListener("click", (e) => {
    autoRotate = !autoRotate;
    e.target.classList.toggle("active", autoRotate);
  });
  document.getElementById("toggleExplodeBtn")?.addEventListener("click", (e) => {
    exploded = !exploded;
    e.target.classList.toggle("active", exploded);
  });
  document.getElementById("resetCamBtn")?.addEventListener("click", () => {
    targetCamPos = new THREE.Vector3(0, 1.1, 4.1);
    vp?.controls.target.set(0, 0, 0);
  });

  // --- Carrinho Persistente ---
  const cartDrawer = document.getElementById("cartDrawer");
  const updateCartUI = () => {
    localStorage.setItem("shop3d_cart", JSON.stringify(cart));
    document.getElementById("cartCount").textContent = cart.reduce((acc, i) => acc + i.qty, 0);

    const listEl = document.getElementById("cartItemsList");
    if (!cart.length) {
      listEl.innerHTML = `<p style="color:#666;font-size:0.9rem;">Seu carrinho está vazio. Clique em qualquer produto da vitrine para inspecionar em 3D e adicionar.</p>`;
    } else {
      listEl.innerHTML = cart
        .map(
          (item, idx) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:0.78rem;color:#666;">${item.variantName} (${item.sku}) • Qtd: ${item.qty}</div>
            <div style="color:#ee4d2d;font-weight:700;">R$ ${(item.price * item.qty).toFixed(2).replace(".", ",")}</div>
          </div>
          <button type="button" class="ctrl-btn remove-cart" data-idx="${idx}">Remover</button>
        </div>
      `
        )
        .join("");

      listEl.querySelectorAll(".remove-cart").forEach((btn) => {
        btn.addEventListener("click", () => {
          cart.splice(Number(btn.dataset.idx), 1);
          updateCartUI();
        });
      });
    }

    const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
    document.getElementById("cartTotal").textContent = `R$ ${total.toFixed(2).replace(".", ",")}`;
  };

  document.getElementById("addToCartModalBtn")?.addEventListener("click", () => {
    const v = activeProduct.variants[activeVarIdx];
    const existing = cart.find((i) => i.sku === v.sku);
    if (existing) existing.qty += 1;
    else {
      cart.push({ name: activeProduct.name, variantName: v.name, sku: v.sku, price: v.price, qty: 1 });
    }
    updateCartUI();
    modalEl.classList.add("hidden");
    cartDrawer.classList.remove("hidden");
  });

  document.getElementById("openCartBtn")?.addEventListener("click", () => cartDrawer.classList.remove("hidden"));
  document.getElementById("closeCartBtn")?.addEventListener("click", () => cartDrawer.classList.add("hidden"));
  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    if (!cart.length) return;
    alert("Pedido confirmado no Shop3D! Variantes 3D sincronizadas com sucesso.");
    cart = [];
    updateCartUI();
    cartDrawer.classList.add("hidden");
  });

  updateCartUI();
}

// =========================================================
// 6. LÓGICA DO PAINEL TÉCNICO (aplicacao.html)
// =========================================================
function initAplicacaoPage() {
  const params = new URLSearchParams(window.location.search);
  const initialId = params.get("produto") || "headset";

  const selectEl = document.getElementById("labProductSelect");
  selectEl.innerHTML = PRODUCTS.map((p, idx) => `<option value="${p.id}">Produto ${idx + 1}: ${p.name}</option>`).join("");

  const container = document.getElementById("labCanvasContainer");
  const vp = createThreeViewport(container);

  const axesHelper = new THREE.AxesHelper(2.2);
  vp.scene.add(axesHelper);

  let currentId = initialId;
  let modelGroup = null;
  let explodeFactor = 0;
  let materialMode = "standard";
  let visibilityMode = "normal";
  let backfaceCulling = true;
  let useTexture = true;
  let showParticles = true;
  let isOrtho = false;

  const particleCount = 120;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 1.6 + (i % 5) * 0.15;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = ((i % 7) - 3) * 0.25;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeo, new THREE.PointsMaterial({ color: 0xee4d2d, size: 0.06 }));
  vp.scene.add(particles);

  const keysPressed = {};
  window.addEventListener("keydown", (e) => (keysPressed[e.key.toLowerCase()] = true));
  window.addEventListener("keyup", (e) => (keysPressed[e.key.toLowerCase()] = false));

  function applyRenderModes() {
    if (!modelGroup) return;
    const prod = PRODUCTS.find((p) => p.id === currentId) || PRODUCTS[0];
    const variant = prod.variants[0];
    const tex = useTexture ? createProceduralTexture(variant.hex) : null;

    modelGroup.traverse((child) => {
      if (!child.isMesh) return;
      const baseColor = child.userData.isPrimary ? new THREE.Color(variant.hex) : new THREE.Color(0x334155);

      if (visibilityMode === "depth") {
        child.material = new THREE.MeshDepthMaterial({ side: backfaceCulling ? THREE.FrontSide : THREE.DoubleSide });
        return;
      }

      const commonOpts = {
        color: baseColor,
        map: child.userData.isPrimary ? tex : null,
        wireframe: visibilityMode === "wireframe",
        side: backfaceCulling ? THREE.FrontSide : THREE.DoubleSide
      };

      if (materialMode === "phong") {
        child.material = new THREE.MeshPhongMaterial({ ...commonOpts, shininess: 95, specular: new THREE.Color(0xffffff) });
      } else if (materialMode === "glass") {
        child.material = new THREE.MeshPhysicalMaterial({
          ...commonOpts,
          transparent: true,
          opacity: 0.55,
          roughness: 0.08,
          ior: 1.5,
          reflectivity: 0.9
        });
      } else {
        child.material = new THREE.MeshStandardMaterial({
          ...commonOpts,
          metalness: variant.metalness,
          roughness: variant.roughness
        });
      }
    });

    document.getElementById("telVisMode").textContent =
      `${visibilityMode === "depth" ? "Z-Buffer" : visibilityMode === "wireframe" ? "Wireframe" : "Padrão"} + ${backfaceCulling ? "FrontSide" : "DoubleSide"}`;
  }

  function loadLabModel(id) {
    currentId = id;
    const prod = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
    document.getElementById("labModelTitle").textContent = `Inspeção Técnica: ${prod.name}`;
    selectEl.value = prod.id;
    if (modelGroup) vp.scene.remove(modelGroup);
    modelGroup = buildProductGroup(prod.id, prod.variants[0]);
    vp.scene.add(modelGroup);
    applyRenderModes();
  }

  selectEl.addEventListener("change", (e) => loadLabModel(e.target.value));
  document.getElementById("ctrlRotY")?.addEventListener("input", (e) => {
    const deg = Number(e.target.value);
    document.getElementById("valRotY").textContent = `${deg}°`;
    if (modelGroup) modelGroup.rotation.y = THREE.MathUtils.degToRad(deg);
  });
  document.getElementById("ctrlScale")?.addEventListener("input", (e) => {
    const s = Number(e.target.value);
    document.getElementById("valScale").textContent = `${s.toFixed(2)}x`;
    if (modelGroup) modelGroup.scale.set(s, s, s);
  });
  document.getElementById("ctrlExplode")?.addEventListener("input", (e) => {
    explodeFactor = Number(e.target.value) / 100;
    document.getElementById("valExplode").textContent = `${e.target.value}%`;
  });
  document.getElementById("btnToggleAxes")?.addEventListener("click", (e) => {
    axesHelper.visible = !axesHelper.visible;
    e.target.classList.toggle("active", axesHelper.visible);
  });
  document.getElementById("btnProjection")?.addEventListener("click", (e) => {
    isOrtho = !isOrtho;
    vp.setOrthographic(isOrtho);
    e.target.classList.toggle("active", isOrtho);
    document.getElementById("telCameraMode").textContent = isOrtho ? "Ortográfica (Paralela)" : "Perspectiva (FOV 45°)";
  });
  document.getElementById("ctrlAmbient")?.addEventListener("input", (e) => {
    vp.ambientLight.intensity = Number(e.target.value);
    document.getElementById("valAmbient").textContent = Number(e.target.value).toFixed(2);
  });
  document.getElementById("ctrlDirLight")?.addEventListener("input", (e) => {
    vp.dirLight.intensity = Number(e.target.value);
    document.getElementById("valDirLight").textContent = Number(e.target.value).toFixed(2);
  });
  document.getElementById("ctrlLightAngle")?.addEventListener("input", (e) => {
    const deg = Number(e.target.value);
    document.getElementById("valLightAngle").textContent = `${deg}°`;
    const rad = THREE.MathUtils.degToRad(deg);
    vp.dirLight.position.set(Math.sin(rad) * 4, Math.cos(rad) * 4, 2.5);
    const lightDir = vp.dirLight.position.clone().normalize();
    const dot = Math.max(0, lightDir.dot(new THREE.Vector3(0, 1, 0)));
    document.getElementById("telLightVec").textContent = `(${lightDir.x.toFixed(2)}, ${lightDir.y.toFixed(2)}, ${lightDir.z.toFixed(2)})`;
    document.getElementById("telDotProduct").textContent = dot.toFixed(2);
  });

  document.querySelectorAll(".mat-mode").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mat-mode").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      materialMode = btn.dataset.mat;
      applyRenderModes();
    });
  });

  document.querySelectorAll(".vis-mode").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".vis-mode").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      visibilityMode = btn.dataset.vis;
      applyRenderModes();
    });
  });

  document.getElementById("btnBackface")?.addEventListener("click", (e) => {
    backfaceCulling = !backfaceCulling;
    e.target.textContent = `Back-Face Culling: ${backfaceCulling ? "ON" : "OFF"}`;
    e.target.classList.toggle("active", backfaceCulling);
    applyRenderModes();
  });

  document.getElementById("btnTexture")?.addEventListener("click", (e) => {
    useTexture = !useTexture;
    e.target.textContent = `Textura Mapeada: ${useTexture ? "ON" : "OFF"}`;
    e.target.classList.toggle("active", useTexture);
    applyRenderModes();
  });

  document.getElementById("btnParticles")?.addEventListener("click", (e) => {
    showParticles = !showParticles;
    particles.visible = showParticles;
    e.target.textContent = `Fluxo de Partículas: ${showParticles ? "ON" : "OFF"}`;
    e.target.classList.toggle("active", showParticles);
  });

  document.getElementById("btnResetLab")?.addEventListener("click", () => {
    vp.getCamera().position.set(0, 1.1, 4.1);
    vp.controls.target.set(0, 0, 0);
    explodeFactor = 0;
    document.getElementById("ctrlExplode").value = 0;
    document.getElementById("valExplode").textContent = "0%";
  });

  loadLabModel(initialId);

  function animateLab() {
    requestAnimationFrame(animateLab);
    if (modelGroup) {
      modelGroup.children.forEach((part) => {
        const target = part.userData.basePos.clone().addScaledVector(part.userData.explodeOffset, explodeFactor);
        part.position.lerp(target, 0.15);
      });
    }
    if (showParticles) {
      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        const px = posAttr.getX(i);
        const pz = posAttr.getZ(i);
        const tang = new THREE.Vector3(-pz, 0, px).normalize().multiplyScalar(0.015);
        posAttr.setX(i, px + tang.x);
        posAttr.setZ(i, pz + tang.z);
      }
      posAttr.needsUpdate = true;
    }
    const cam = vp.getCamera();
    if (keysPressed["w"]) cam.position.z -= 0.04;
    if (keysPressed["s"]) cam.position.z += 0.04;
    if (keysPressed["a"]) cam.position.x -= 0.04;
    if (keysPressed["d"]) cam.position.x += 0.04;
    vp.controls.update();
    vp.renderer.render(vp.scene, cam);
  }
  animateLab();
}

const page = document.body.dataset.page;
if (page === "index") {
  initShopeeHome();
} else if (page === "aplicacao") {
  initAplicacaoPage();
}