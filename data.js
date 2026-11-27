// Contenido del portafolio. Edita aquí; main.js lo pinta todo.
// Datos verificados contra los repos de GitHub (nov 2026).
window.DATA = {
  name: "Jose Mauricio Quispe Estrada",
  first: "Mauricio",
  last: "Quispe Estrada",
  roles: [
    "Encargado de Sistemas & Business Intelligence",
    "Backend · Integraciones · Arquitectura",
    "Pedidos con IA · Ollama → OpenAI",
    "APIs .NET 8 / 10 · Clean Architecture",
    "Integraciones ERP · SAP · TR4 · SIAT",
    "Robots de scraping y automatización",
  ],
  tagline:
    "Construyo APIs, middlewares y robots que conectan ERPs, el SIAT y modelos de IA, para que pedidos, precios y facturas se muevan sin trabajo manual.",
  status: "Encargado de Sistemas & BI en Colher",
  location: "Santa Cruz, Bolivia",
  cv: "cv-mauricio-quispe.pdf",
  email: "mauricioquispeestrada@gmail.com",
  phone: "+591 68912541",
  linkedin: "https://www.linkedin.com/in/mauricio-quispe-estrada-b0bbb1140/",
  github: "MQE10",

  profile: {
    nombre: "Mauricio Quispe",
    rol: "Encargado de Sistemas & BI",
    empresa: "Colher",
    base: "Santa Cruz, BO",
    foco: ["APIs", "Middlewares", "IA aplicada", "ERPs"],
    stack: ["C#", ".NET 8", "Angular", "SQL Server"],
    microservicios_colher: 9,
    ia_en_produccion: true,
  },

  stats: [
    { n: 1900, suffix: "+", label: "commits propios" },
    { n: 700, suffix: "+", label: "endpoints construidos" },
    { n: 20, suffix: "", label: "sistemas externos integrados" },
    { n: 9, suffix: "", label: "microservicios en Colher" },
  ],

  marquee: ["C#", ".NET 8 / 10", "ASP.NET Core", "EF Core", "Angular 19 / 21", "PrimeNG", "Tailwind", "SQL Server", "SAP HANA", "SAP B1 Service Layer", "TR4 ERP", "SIAT", "OpenAI", "Ollama", "PuppeteerSharp", "Playwright", "SignalR", "Quartz.NET", "Serilog + Seq", "GitHub Actions", "IIS", "NestJS", "Leaflet", "QuestPDF"],

  intro: [
    "Soy <strong>Ingeniero de Sistemas</strong> y trabajo donde los sistemas se hablan entre sí: <strong>APIs, middlewares e integraciones</strong> que conectan ERPs como SAP y TR4 con el SIAT, portales web y, cada vez más, con modelos de IA.",
    "Hoy estoy en <strong>Colher</strong>. Desde septiembre de 2025 ya construíamos para ellos —entre otros, el <strong>pipeline de pedidos con IA</strong>, que nació con un modelo local en Ollama y luego pasó a OpenAI— y desde abril de 2026 soy <strong>Encargado de Sistemas y Business Intelligence</strong>. Soy responsable de un ecosistema de <strong>9 microservicios .NET</strong>, el portal corporativo, su CI/CD y los tableros con los que el área comercial mide cobertura, márgenes y metas.",
    "Antes pasé por Tiendas 3B, Makro Parque y la Universidad Domingo Savio: integraciones con SAP HANA y SAP Business One, precios en tiempo real con SignalR, administración de SQL Server y liderazgo de equipos pequeños. Me gusta el software que se nota en la operación del día a día.",
  ],

  facts: [
    { ico: "🎓", label: "Educación", value: "Ingeniería de Sistemas", sub: "Universidad Privada Domingo Savio · 2018–2024" },
    { ico: "🏢", label: "Actualmente", value: "Encargado de Sistemas & BI", sub: "Colher · proyectos desde sep 2025, en el equipo desde abr 2026" },
    { ico: "📈", label: "Business Intelligence", value: "Datos para decidir", sub: "Cobertura, margen vs. metas, comisiones y KPIs de ventas" },
    { ico: "🤖", label: "Especialidad", value: "IA aplicada a procesos", sub: "Órdenes de compra PDF/Excel → pedidos en el ERP" },
    { ico: "🔗", label: "Integraciones", value: "~20 sistemas externos", sub: "SAP · TR4 · SAI · SIAT · Graph · POS · scraping" },
    { ico: "🌎", label: "Idiomas", value: "Español nativo", sub: "Inglés básico (técnico)" },
  ],

  // lvl = barra visual (0-100). note = texto corto a la derecha.
  stack: [
    { cat: "Backend", color: "#46d7ff", items: [
      { n: "C# · .NET 8 / .NET 10", lvl: 95, note: "principal" },
      { n: "ASP.NET Core Web API", lvl: 95 },
      { n: "Entity Framework Core (DB-first)", lvl: 90 },
      { n: "Quartz.NET · jobs programados", lvl: 85 },
      { n: "Node.js · NestJS", lvl: 72 },
      { n: "Python", lvl: 55 },
    ]},
    { cat: "IA", color: "#9b7bff", items: [
      { n: "OpenAI API (texto + visión)", lvl: 82, note: "producción" },
      { n: "Ollama · qwen2.5 local", lvl: 80 },
      { n: "Salida JSON con esquema", lvl: 85 },
      { n: "Claude Code · skills y plugins", lvl: 85 },
      { n: "OpenCV / MTCNN", lvl: 50 },
    ]},
    { cat: "Integraciones", color: "#ff7ad9", items: [
      { n: "SAP HANA (ODBC)", lvl: 85 },
      { n: "SAP Business One Service Layer", lvl: 78 },
      { n: "TR4 ERP", lvl: 92, note: "734 tablas" },
      { n: "SIAT · impuestos Bolivia", lvl: 88 },
      { n: "Microsoft Graph (OAuth2)", lvl: 80 },
      { n: "Power Automate", lvl: 70 },
    ]},
    { cat: "Automatización", color: "#b6f36a", items: [
      { n: "PuppeteerSharp / Puppeteer", lvl: 85 },
      { n: "Playwright .NET", lvl: 80 },
      { n: "PDF: iText7 · PdfPig · QuestPDF", lvl: 85 },
      { n: "Excel: EPPlus · ClosedXML", lvl: 88 },
    ]},
    { cat: "Frontend", color: "#46d7ff", items: [
      { n: "Angular 19 / 21 (signals)", lvl: 85 },
      { n: "PrimeNG", lvl: 88 },
      { n: "Tailwind CSS", lvl: 80 },
      { n: "Leaflet + Turf.js (mapas)", lvl: 65 },
      { n: "Chart.js", lvl: 75 },
    ]},
    { cat: "Datos", color: "#ffb547", items: [
      { n: "SQL Server", lvl: 92, note: "DBA" },
      { n: "T-SQL · stored procedures", lvl: 88 },
      { n: "PostgreSQL", lvl: 70 },
      { n: "MySQL", lvl: 65 },
      { n: "MemoryCache con TTL por periodo", lvl: 80 },
    ]},
    { cat: "Tiempo real", color: "#9b7bff", items: [
      { n: "SignalR", lvl: 85 },
      { n: "Socket.IO", lvl: 70 },
      { n: "NATS", lvl: 55 },
      { n: "RabbitMQ · gRPC", lvl: 50 },
    ]},
    { cat: "DevOps", color: "#ff7ad9", items: [
      { n: "GitHub Actions → IIS (tags)", lvl: 88 },
      { n: "Windows Server / IIS", lvl: 88 },
      { n: "Jenkins", lvl: 70 },
      { n: "Serilog + Seq", lvl: 75 },
      { n: "Docker", lvl: 60 },
    ]},
  ],

  // Proyecto insignia: animación del pipeline
  featured: {
    kicker: "// colher · sep 2025 → hoy · trabajo en equipo",
    title: 'Pedidos con IA: <span class="grad">de un PDF a una orden en el ERP</span>',
    desc: [
      "Los clientes envían sus órdenes de compra en PDF, Excel o CSV, cada uno con su propio formato. El pipeline lee el documento con un LLM, cruza cada línea con el catálogo y registra el pedido en el ERP TR4. Lo que no cuadra (sin match, sin precio o sin stock) queda en un backlog para revisión.",
      "Yo construí la <strong>v1 con Ollama</strong> (qwen2.5 3B corriendo en servidores propios), la integración en el portal, la cascada de matching y el registro en el ERP. En la <strong>v2</strong> el equipo movió la extracción a un microservicio <strong>MiddlewareIA con OpenAI</strong>. Cambia la versión abajo para ver la diferencia.",
    ],
    badges: ["IA en producción", "Ollama → OpenAI", ".NET 8", "Clean Architecture", "TR4 ERP", "SQL Server"],
    engines: {
      ollama: {
        nodes: [
          { ico: "📄", name: "Orden de compra", sub: "PDF subido al portal" },
          { ico: "🔍", name: "Texto del PDF", sub: "iText7 · por páginas" },
          { ico: "🦙", name: "Ollama", sub: "qwen2.5:3b-instruct", ai: true },
          { ico: "🧩", name: "Matching", sub: "código · barras · proveedor · manual" },
          { ico: "🏭", name: "ERP TR4", sub: "vía MiddlewareTr4API" },
        ],
        logs: [
          [["io", "← orden de compra subida · cliente NIT ****042 · 3 páginas"]],
          [["io", "texto extraído con iText7 · 41 filas candidatas"]],
          [["ai", "ollama /api/chat · format = JSON schema"], ["wr", "⚠ página 3: respuesta incompleta → fallback regex fila por fila"]],
          [["ok", "36/41 líneas con match · 5 al backlog"]],
          [["ok", "✓ pedido importado en TR4"]],
        ],
        metrics: [
          { v: "qwen2.5 3B", l: "modelo local, on-premise" },
          { v: "$0", l: "costo por token" },
          { v: "JSON schema", l: "respuesta con formato forzado" },
          { v: "Regex", l: "respaldo si el modelo falla" },
        ],
      },
      openai: {
        nodes: [
          { ico: "📄", name: "Orden de compra", sub: "PDF · XLSX · CSV" },
          { ico: "✂️", name: "Chunking", sub: "bloques de 2 páginas" },
          { ico: "🧠", name: "MiddlewareIA", sub: "OpenAI · prompt de 18 reglas", ai: true },
          { ico: "🧩", name: "Matching", sub: "código · barras · proveedor · manual" },
          { ico: "🏭", name: "ERP TR4", sub: "vía MiddlewareTr4API" },
        ],
        logs: [
          [["io", "← orden de compra subida · tipo detectado por firma %PDF-"]],
          [["io", "PDF dividido en 2 bloques de 2 páginas"]],
          [["ai", "openai · bloque 1/2 → 24 ítems"], ["ai", "openai · bloque 2/2 → 17 ítems · merge sin duplicados"]],
          [["ok", "41/41 líneas con match · precios de costo y venta completados"]],
          [["ok", "✓ pedido importado en TR4 · usuario notificado"]],
        ],
        metrics: [
          { v: "18 reglas", l: "en el prompt de extracción" },
          { v: "2 páginas", l: "por bloque en PDFs grandes" },
          { v: "4 niveles", l: "de matching contra el catálogo" },
          { v: "Polly", l: "reintentos y timeout configurables" },
        ],
      },
    },
  },

  // cat: categorías de filtro. hue: color. star: etiqueta destacada (ocupa 2 columnas)
  projects: [
    {
      title: "Pipeline de pedidos con IA", period: "2025 – hoy", role: "Backend · IA · trabajo en equipo", ico: "🧠", hue: "#9b7bff",
      cat: ["IA", "Integraciones"], star: "PROYECTO INSIGNIA",
      summary: "Órdenes de compra en PDF/Excel leídas por un LLM, cruzadas con el catálogo y registradas como pedidos en el ERP. v1 con Ollama, v2 con OpenAI.",
      long: "Los clientes mandan órdenes de compra en formatos distintos. El pipeline extrae NIT, razón social, número de orden y las líneas (códigos, barras, descripción, cantidad, precio) con un LLM, las cruza con el catálogo del cliente y registra el pedido en el ERP TR4. Las líneas sin match, sin precio o sin stock van a un backlog para revisión.",
      highlights: [
        "v1 propia: Ollama (qwen2.5:3b-instruct) con respuesta forzada a JSON schema y respaldo por regex",
        "Matching en 4 niveles: código interno → código de barras → código del proveedor → tabla de match manual por cliente",
        "v2 del equipo: microservicio MiddlewareIA con OpenAI, PDFs divididos en bloques de 2 páginas y reintentos con Polly",
        "El tipo de archivo se detecta por contenido (firma %PDF-), no por extensión",
        "Registro del pedido en TR4 a través de MiddlewareTr4API",
      ],
      stack: ["C#", ".NET 8", "Ollama", "OpenAI", "iText7", "PdfPig", "SQL Server", "Angular"],
    },
    {
      title: "Portal administrativo", period: "2025 – hoy", role: "Autor principal · full stack", ico: "🌐", hue: "#46d7ff",
      cat: ["Web", "Backend", "Datos"], star: "162 ENDPOINTS",
      summary: "La plataforma central de la empresa: ventas, comisiones, finanzas, BI, marketing, stock y mapas de zonas. API .NET + SPA Angular 19 con 108 componentes.",
      long: "Back office de una empresa distribuidora. La API tiene 26 controladores y 162 endpoints; la SPA en Angular 19 tiene 108 componentes. Se versiona con SemVer y se despliega por tags con GitHub Actions a IIS.",
      highlights: [
        "Comisiones con cierre y reapertura de periodo e historial de cambios",
        "Dashboards de KPIs, avance diario por vendedor y jerarquía de ventas",
        "Mapas de zonas en Leaflet + Geoman + Turf.js para dibujar y validar polígonos",
        "Reportes de marketing en PDF con QuestPDF y exportaciones a Excel",
        "Permisos por tarea validados en el backend",
        "Deploy solo con tag vX.Y.Z, health check y aviso por correo",
      ],
      stack: ["C#", ".NET 8", "EF Core", "Angular 19", "PrimeNG", "Tailwind", "Leaflet", "QuestPDF", "GitHub Actions"],
    },
    {
      title: "MiddlewareTr4API · hub del ERP", period: "2025 – hoy", role: "Autor (179 commits)", ico: "🔗", hue: "#b6f36a",
      cat: ["Integraciones", "Backend", "Datos"],
      summary: "Capa de integración con el ERP TR4: 78 endpoints que sincronizan ventas, precios, cobranzas e inventario sobre un modelo de 734 tablas.",
      highlights: [
        "24 endpoints de sincronización: ventas y anulaciones, precios e historial, cuentas por cobrar, cobranzas e inventario",
        "Escritura en TR4: alta de clientes e importación de pedidos",
        "Tipo de cambio del BCB y UFV de forma automática",
        "Reportes en Excel enviados por correo y endpoints para Power Automate",
        "Más de 25 documentos sobre tablas y procedimientos del ERP",
      ],
      stack: ["C#", ".NET 8", "EF Core", "ODBC", "Quartz", "ClosedXML", "Microsoft Graph"],
    },
    {
      title: "Robots del SIAT", period: "2025 – 2026", role: "Automatización", ico: "🧾", hue: "#ff7ad9",
      cat: ["Automatización", "Integraciones"],
      summary: "Navegadores headless que entran al portal de impuestos de Bolivia para validar facturas, descargar registros de compras y ventas y bajar PDFs en lote.",
      highlights: [
        "PuppeteerSharp con modo stealth y descargas habilitadas vía Chrome DevTools Protocol",
        "Descarga del Registro de Ventas mensual con historial de archivos",
        "Descarga masiva de facturas y notas de crédito/débito desde un CSV del SIAT o del ERP; ZIP + resumen enviado por correo",
        "Validación de facturas y descarga programada de compras (cron diario)",
      ],
      stack: ["C#", ".NET 8", "PuppeteerSharp", "NestJS", "Puppeteer", "Prisma", "Microsoft Graph"],
    },
    {
      title: "ScrappingAPI · precios de la competencia", period: "2026", role: "Autor (51 commits)", ico: "🕷️", hue: "#ffb547",
      cat: ["Automatización", "Datos"],
      summary: "Scrapers con Playwright que leen catálogos de un supermercado, una farmacia y una plataforma B2B, detectan cambios de precio y los cruzan con el catálogo propio.",
      highlights: [
        "Catálogo y sucursales de supermercado con detección de cambios de precio",
        "Sincronización de farmacia por marca o código de barras con match automático",
        "Comparación contra el precio público (PVP) de los artículos propios",
        "Historial exportado a Excel y enviado por correo (OAuth2)",
      ],
      stack: ["C#", ".NET 8", "Playwright", "EF Core", "EPPlus", "MemoryCache"],
    },
    {
      title: "Plataforma de Business Intelligence", period: "2026", role: "Encargado de BI · autor (112 commits)", ico: "📊", hue: "#46d7ff",
      cat: ["Datos", "Backend"],
      summary: "Matrices de cobertura vendedor × cliente × SKU, margen contra metas y heatmaps de clientes, con datos filtrados según el usuario del token.",
      highlights: [
        "Matriz de cobertura con estados Nuevo / No vendido / No recomendado",
        "Margen contra metas, inventario y analítica por cliente",
        "Agrupación de clientes por cadena (NIT, región)",
        "Caché en memoria: 8 h el periodo actual, 24 h los periodos cerrados",
      ],
      stack: ["C#", ".NET 8", "EF Core", "MemoryCache", "JWT", "Chart.js"],
    },
    {
      title: "DevKit · ingeniería asistida por IA", period: "2026", role: "Autor (73 commits)", ico: "🛠️", hue: "#9b7bff",
      cat: ["IA", "DevOps"],
      summary: "Marketplace de plugins de Claude Code que comparten 13 repos: convenciones, commits por módulo con SemVer automático, releases por tag y un CI/CD estándar.",
      highlights: [
        "Un plugin por proyecto más plugins compartidos de convenciones y CI/CD",
        "Skills que calculan la versión, dividen commits por módulo y abren el PR",
        "Release por tag que dispara el deploy a producción",
        "Documentación funcional sincronizada con un hook",
      ],
      stack: ["Claude Code", "Skills", "Hooks", "GitHub Actions", "SemVer"],
    },
    {
      title: "Microservicios de plataforma", period: "2025 – hoy", role: "Autor principal", ico: "🔐", hue: "#b6f36a",
      cat: ["Backend"],
      summary: "Security, Access, Gallery y Colmena: los servicios que comparten todas las apps de la empresa.",
      highlights: [
        "SecurityAPI: RBAC con apps, módulos, roles y tareas (39 endpoints)",
        "AccessAPI: login centralizado con cifrado AES y jerarquía de vendedores en el JWT",
        "GalleryAPI: almacenamiento de archivos con hash SHA y miniaturas",
        "ColmenaAPI: sincronización por pasos para la app móvil de ventas de campo",
      ],
      stack: ["C#", ".NET 8", "JWT", "AES", "EF Core", "GitHub Actions"],
    },
    {
      title: "Middleware retail · SAP", period: "2024 – 2026", role: "Autor (130 commits)", ico: "🏬", hue: "#ff7ad9",
      cat: ["Integraciones", "Backend"],
      summary: "Hub de integración de una cadena retail: datos maestros desde SAP HANA, facturación electrónica, certificados de regalo en el POS y migraciones.",
      highlights: [
        "Lectura de SAP HANA por ODBC: proveedores, artículos, categorías, tiendas, stock mínimo",
        "59 endpoints en 15 controladores",
        "Certificados de regalo en el POS vía SSH/SFTP",
        "Cola de tareas en segundo plano propia y correos programados",
        "Participación en el portal de integración (210 commits): importador a SAP Business One Service Layer",
      ],
      stack: ["C#", ".NET 8", "SAP HANA", "SAP B1", "ODBC", "Quartz", "SSH.NET", "EPPlus"],
    },
    {
      title: "Plataforma B2B · catálogo PIM farmacéutico", period: "2026", role: "Colaborador · modelo de datos y PIM", ico: "💊", hue: "#b6f36a",
      cat: ["Web", "Backend", "Datos"],
      summary: "Plataforma B2B entre una cadena farmacéutica y sus proveedores. Aporté el modelo de datos del negocio y el módulo web del catálogo maestro (PIM).",
      long: "Proyecto en equipo sobre .NET 10, PostgreSQL 18 y Angular, con Clean Architecture y CQRS. Mis aportes: los esquemas de la base (organizaciones, catálogo, precios, ventas, facturación, logística, comunicaciones y auditoría), los datos semilla de desarrollo, el reseteo de contraseña por un administrador, la colección de Postman y las páginas del catálogo PIM.",
      highlights: [
        "10 esquemas SQL versionados con DbUp: catálogo, precios, ventas, facturación, logística y auditoría",
        "Catálogo PIM en Angular: artículos, proveedores, sucursales, clasificaciones, temporalidad y tablas de demanda",
        "Cargas masivas por CSV en dos pasos (validar y aplicar) con detalle de errores",
        "Reseteo de contraseña por administrador, con tests unitarios y de integración",
        "Colección de Postman con más de 2.500 líneas para toda la API",
      ],
      stack: [".NET 10", "PostgreSQL", "DbUp", "Wolverine", "Angular", "PrimeNG", "Postman", "Testcontainers"],
    },
    {
      title: "Stockly · inventario y POS", period: "2026", role: "Full stack", ico: "📦", hue: "#46d7ff",
      cat: ["Web", "Backend"],
      summary: "Producto propio de inventario y punto de venta: API .NET con 35 endpoints y SPA en Angular 21 zoneless con signals.",
      highlights: [
        "Artículos, almacenes, movimientos, stock y venta directa",
        "Usuarios, roles y permisos",
        "Importación masiva de stock inicial desde Excel con validación",
        "Hojas de conteo en PDF/Excel y gráficos de ventas",
      ],
      stack: ["C#", ".NET", "Angular 21", "Signals", "PrimeNG", "Tailwind 4", "Vitest"],
    },
    {
      title: "Precios y auditoría en tiempo real", period: "2024", role: "Programador", ico: "⚡", hue: "#ffb547",
      cat: ["Backend", "Integraciones"],
      summary: "Cambio de precios con aprobación y distribución en vivo al ERP y al POS con SignalR, más auditoría de bodega y picking.",
      highlights: [
        "Pricing.API: 44 endpoints, ofertas, subsidios, listas dinámicas y precios mayoristas",
        "Hub SignalR para propagar precios en tiempo real",
        "ProductAudit.API: picking, observaciones e ingresos (87 commits propios)",
        "Trazas con Serilog + Seq",
      ],
      stack: ["C#", ".NET 7", "SignalR", "EF Core", "Serilog", "Seq", "SQL Server"],
    },
    {
      title: "ERP comercial y punto de venta", period: "Jul – Dic 2024", role: "Frontend · autor principal (133 commits)", ico: "🧮", hue: "#9b7bff",
      cat: ["Web"], star: "POS + ERP",
      summary: "ERP completo para una cadena de compra y venta: punto de venta con impresión, cierre de caja, compras, inventario de insumos, cuentas, clientes, proveedores y reportes.",
      long: "SPA en Angular 18 que hice casi por completo en seis meses: tres áreas con permisos propios (superadmin, administración y ventas) y más de 25 pantallas. El cajero inicia sesión en su punto de venta, vende, imprime y al final del turno cierra caja; administración controla compras, insumos, cuentas y reportes.",
      highlights: [
        "POS: búsqueda de artículos, carrito, calculadora, cobro, factura e impresión del ticket",
        "Pedidos pendientes y ventas completadas, con filtros por rango de fechas",
        "Cierre de caja por cajero con confirmación y resumen de ventas del turno",
        "Cajas y cuentas: movimientos, saldos disponibles y detalle paginado",
        "Compras con ítems, pagos parciales y comprobantes en imagen (drag & drop)",
        "Inventario de productos e insumos, con traspasos y su historial",
        "Configuración de bancos, monedas y tipos de cuenta; usuarios y puntos de venta",
        "Reportes de compras y ventas",
      ],
      stack: ["Angular 18", "PrimeNG", "TypeScript", "SCSS", "Firebase", "jsPDF"],
    },
    {
      title: "Login con reconocimiento facial", period: "2022", role: "Proyecto IA", ico: "👁️", hue: "#46d7ff",
      cat: ["IA"],
      summary: "App de escritorio que inicia sesión reconociendo el rostro del usuario.",
      highlights: ["Detección de rostros con MTCNN (TensorFlow) y OpenCV", "Interfaz en Tkinter y usuarios en MySQL"],
      stack: ["Python", "OpenCV", "TensorFlow", "MySQL"],
    },
    {
      title: "Portales académicos", period: "2022 – 2023", role: "Desarrollador nacional", ico: "🎓", hue: "#ff7ad9",
      cat: ["Web", "Backend"],
      summary: "Portal de seguridad, portal académico, noticias, extensión universitaria, concurso de fotografía y archivos.",
      highlights: ["Portal de seguridad compartido por tres instituciones", "Portal académico para estudiantes", "APIs .NET de correo, archivos y noticias", "Gestión del equipo de desarrollo"],
      stack: ["C#", ".NET", "Angular", "PrimeNG", "SQL Server"],
    },
  ],

  // Sección "Mi rol en Colher": un área de TI completa en una persona
  colher: {
    lead: "En Colher llevo solo el área de TI. Hago el trabajo que en una empresa mediana se reparte entre <strong>5 y 8 especialistas</strong>: diseñar y construir los sistemas internos, conectarlos entre sí, convertir datos en decisiones y mantener servidores, correo, red y usuarios funcionando.",
    levels: [
      { key: "core", name: "Core", desc: "donde está el valor diferencial", color: "#9b7bff" },
      { key: "alto", name: "Alto", desc: "capacidades productivas", color: "#46d7ff" },
      { key: "op", name: "Operativo", desc: "lo que mantiene todo encendido", color: "#b6f36a" },
    ],
    roles: [
      { lvl: "core", ico: "🏛️", name: "Arquitecto de soluciones", what: "Decido cómo se estructuran los sistemas: qué va separado, qué se conecta con qué y qué estándar se usa.", proof: "~12 servicios con responsabilidades separadas y una plantilla .NET propia como estándar." },
      { lvl: "core", ico: "🔗", name: "Ingeniero de integraciones", what: "Hago que los sistemas se pasen la información solos, sin copiar datos a mano.", proof: "Middlewares en producción para el ERP TR4, DualBiz e IA; integración con WhatsApp Business." },
      { lvl: "core", ico: "⚙️", name: "Desarrollador backend .NET", what: "Construyo la lógica interna de los sistemas de la empresa.", proof: "8+ APIs activas: portal, seguridad, accesos, datos, BI, scraping y jobs." },
      { lvl: "core", ico: "🧪", name: "Ingeniero de datos", what: "Extraigo, limpio, transformo y entrego información confiable.", proof: "Pipelines en Python, exportaciones de usuarios e inventarios, reglas explícitas de calidad de datos." },
      { lvl: "alto", ico: "🖥️", name: "Desarrollador frontend", what: "Construyo las pantallas que usan los empleados todos los días.", proof: "Portal Colher en Angular, en producción." },
      { lvl: "alto", ico: "🕷️", name: "Automatización y scraping", what: "Traigo información externa sin trabajo manual.", proof: "ScrappingAPI: precios de la competencia y libros de compras." },
      { lvl: "alto", ico: "📈", name: "Analista BI", what: "Convierto datos en reportes para decidir.", proof: "API de BI, dashboards de KPIs y Power BI sobre SQL Server y PostgreSQL." },
      { lvl: "op", ico: "🗄️", name: "DBA", what: "Cuido que las bases de datos respondan rápido y bien.", proof: "SQL Server y PostgreSQL: optimización, stored procedures, ingeniería inversa de estructuras." },
      { lvl: "op", ico: "🌐", name: "Redes", what: "Mantengo la conectividad y su seguridad.", proof: "Firewall, publicación de servicios y accesos restringidos." },
      { lvl: "op", ico: "🧰", name: "Sistemas y Microsoft 365", what: "Mantengo servidores y el ecosistema Microsoft.", proof: "Windows Server, IIS, respaldos y monitoreo; Exchange Online, OneDrive, licencias y usuarios." },
      { lvl: "op", ico: "🛟", name: "Soporte técnico", what: "Resuelvo los problemas del día a día de los usuarios.", proof: "Remoto y presencial: hardware, software, migraciones e incidencias." },
      { lvl: "op", ico: "🤝", name: "Gestión TI y compras", what: "Negocio con proveedores y cuido el gasto en tecnología.", proof: "Planes corporativos, cotizaciones, evaluación de licencias y reutilización de hardware." },
    ],
    principles: [
      { ico: "🧭", title: "Los datos ambiguos no se inventan", text: "En una clasificación sin campo de género, los casos dudosos van a \"sin clasificar\" en vez de forzarlos. Antes de elegir el método medí reglas contra diccionario manual: ~17,6 % de discrepancia." },
      { ico: "💰", title: "Antes de comprar, análisis", text: "Las compras relevantes pasan por un análisis técnico-financiero: riesgo, costo total y alternativas, como servidor físico contra nube." },
      { ico: "🏦", title: "Entiendo el negocio local", text: "Nómina boliviana (AFP, Gestora, RC-IVA, F-110), banca e impuestos SIAT. Un sistema que entiende el negocio sale bien a la primera." },
      { ico: "🤖", title: "IA como acelerador, criterio humano", text: "Uso Claude Code para escribir código más rápido. La arquitectura, la seguridad, las integraciones y la operación en producción siguen siendo decisiones mías." },
    ],
  },

  experience: [
    {
      org: "Colher", logo: "logos/colher-icon.png", logoBg: "#ffffff", role: "Encargado de Sistemas & Business Intelligence", period: "Sep 2025 — hoy", now: true, color: "#9b7bff",
      phases: [
        { when: "Sep 2025", what: "proyectos como equipo externo" },
        { when: "Abr 2026", what: "Encargado de Sistemas & BI" },
      ],
      bullets: [
        "Llevo solo el área de TI: arquitectura, desarrollo, integraciones, datos y BI, infraestructura, Microsoft 365, soporte y compras de tecnología.",
        "Diseñé un ecosistema de ~12 servicios con responsabilidades separadas (seguridad, accesos, datos, un middleware por integración).",
        "BI: matrices de cobertura vendedor × cliente × SKU, margen contra metas, comisiones y dashboards de KPIs.",
        "Pipeline de pedidos con IA: v1 con Ollama, integración en el portal, matching y registro en el ERP TR4.",
        "Autor principal del Portal Colher (162 endpoints, SPA con 108 componentes) y de MiddlewareTr4API (78 endpoints).",
        "APIs de scraping de competencia, seguridad, accesos, galería y app de ventas de campo.",
        "Robots del SIAT para descargar registros y facturas en lote.",
        "Estandarización: CI/CD por tags a IIS en 9 repos y un devkit de plugins de Claude Code.",
      ],
      tags: ["C#", ".NET 8", "Angular 19", "Ollama", "OpenAI", "TR4", "SIAT", "Playwright", "GitHub Actions"],
    },
    {
      org: "Tiendas 3B", logo: "logos/tiendas3b-icon.png", logoBg: "#ffffff", role: "Analista de desarrollo de software", period: "2024 — 2026", color: "#46d7ff",
      bullets: [
        "Middleware de integración con SAP HANA (ODBC) y facturación electrónica.",
        "Back office del portal 3B junto al equipo: importador a SAP Business One Service Layer.",
        "APIs con .NET y Node, tiempo real con SignalR.",
        "Extracción de datos de documentos con IA (Ollama) y automatización del SIAT.",
        "Gestión de bases de datos SQL Server y del equipo de desarrollo.",
      ],
      tags: ["C#", ".NET 8", "NestJS", "SAP HANA", "SAP B1", "SignalR", "SQL Server"],
    },
    {
      org: "Makro Parque", logo: "logos/makro-icon.png", logoBg: "#d8272f", role: "Programador", period: "2023 — 2024", color: "#b6f36a",
      bullets: [
        "Frontend del ERP de Te Lo Compro.",
        "APIs .NET de precios (SignalR en tiempo real), auditoría de productos, seguridad y tarjetas de descuento.",
        "Integraciones con el ERP SAI y gestión de BD SQL Server.",
        "Despliegue automático con CI/CD.",
      ],
      tags: ["C#", ".NET 7", "Angular", "SignalR", "SQL Server", "Jenkins"],
    },
    {
      org: "Universidad Privada Domingo Savio", logo: "logos/upds-alt.png", logoBg: "#ffffff", role: "Desarrollador Nacional de Aplicaciones", period: "2022 — 2023", color: "#ff7ad9",
      bullets: [
        "Desarrollo de APIs con .NET y aplicaciones web a nivel nacional.",
        "Gestión del equipo de desarrollo.",
      ],
      tags: ["C#", ".NET", "Angular", "PrimeNG"],
    },
  ],

  // Franja de logos debajo de la línea de tiempo
  brands: [
    { name: "Colher", logo: "logos/colher.png", bg: "#17162b" },
    { name: "Contectia", logo: "logos/contectia.png", bg: "#ffffff" },
    { name: "Tiendas 3B Bolivia", logo: "logos/tiendas3b.png", bg: "#1b1b1f" },
    { name: "Te Lo Compro", logo: "logos/telocompro.png", bg: "#ffffff" },
    { name: "Makro Parque", logo: "logos/makro.png", bg: "#d8272f" },
    { name: "Universidad Privada Domingo Savio", logo: "logos/upds.png", bg: "#ffffff" },
  ],

  education: [
    { period: "2018 — 2024", title: "Ingeniería de Sistemas", place: "Universidad Privada Domingo Savio" },
    { period: "2016", title: "Mantenimiento y reparación de PC", place: "Instituto Técnico Domingo Savio" },
  ],

  aiStory: [
    "sep 2025 · v1 → PDF → iText7 → Ollama (qwen2.5:3b-instruct) con JSON schema",
    "                si el modelo falla: respaldo con regex fila por fila",
    "sep 2025 · el portal empieza a usar MiddlewareIA (OpenAI)",
    "           v2 → bloques de 2 páginas, prompt de 18 reglas, reintentos con Polly",
    "después  · matching en 4 niveles → pedido en el ERP TR4 · lo dudoso va al backlog",
    "",
    "Regla de oro: la IA propone, la validación decide. Nada entra al ERP sin pasar por el catálogo.",
  ],
};
