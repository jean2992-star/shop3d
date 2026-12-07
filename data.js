export const PRODUCTS = [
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