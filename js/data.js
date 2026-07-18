/* ============================================================
   Antares Native — Datos de marca y catálogo de productos
   Edita este archivo para actualizar precios, textos o productos.
   ============================================================ */

const BRAND = {
  name: "Antares Native",
  tagline: "Cosmética natural hecha a mano",
  phone: "573011995004",                 // WhatsApp (formato internacional, sin +)
  phonePretty: "+57 301 199 5004",
  email: "antaresnative21@gmail.com",
  instagram: "https://instagram.com/antaresnative",
  facebook: "https://facebook.com/AntaresNative",
  location: "Roldanillo, Valle del Cauca — Colombia",
};

/* Categorías de la tienda (el orden define el orden en la página) */
const CATEGORIES = [
  { id: "jabones",  name: "Jabones Artesanales", short: "Jabones",  blurb: "Barras naturales en frío, con figuras y aromas únicos.", img: "assets/img/jabon-naranja-maracuya.jpg" },
  { id: "facial",   name: "Cuidado Facial",      short: "Facial",   blurb: "Rituales suaves para nutrir, limpiar y renovar tu rostro.", img: "assets/img/serum-hialuronico.jpg" },
  { id: "corporal", name: "Cuidado Corporal",    short: "Corporal", blurb: "Fórmulas botánicas para hidratar y cuidar tu piel.", img: "assets/img/crema-hidratante.jpg" },
  { id: "capilar",  name: "Línea Capilar",       short: "Capilar",  blurb: "Cabello fuerte y con brillo, sin químicos agresivos.", img: "assets/img/champu-liquido.jpg" },
  { id: "hombres",  name: "Línea de Hombres",    short: "Hombres",  blurb: "Barba, afeitado y cabello con ingredientes naturales.", img: "assets/img/kit-hombres.jpg" },
  { id: "verano",   name: "Línea Verano",        short: "Verano",   blurb: "Protección, frescura y repelente de origen natural.", img: "assets/img/repelente.jpg" },
];

/* Productos.
   variants: cada presentación con su precio (COP). price:null => "Consultar". */
const PRODUCTS = [
  /* ---------------- JABONES ---------------- */
  {
    id: "jabon-avena-miel", cat: "jabones", name: "Jabón de Avena y Miel",
    tagline: "Hidratante · Calmante · Antiséptico",
    desc: "Hidrata en profundidad dejando la piel más suave y saludable. Recomendado para pieles secas, maduras, mixtas, grasas y muy delicadas, con psoriasis, eccema o alergias.",
    img: "assets/img/jabon-avena-miel.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-carbon-activado", cat: "jabones", name: "Jabón de Carbón Activado",
    tagline: "Purificante · Anti-acné",
    desc: "Combate las bacterias que causan el acné, eliminando impurezas y el exceso de grasa de los poros acumulados y obstruidos.",
    img: "assets/img/jabon-carbon-activado.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-calendula-manzanilla", cat: "jabones", name: "Jabón de Caléndula y Manzanilla",
    tagline: "Calmante · Uso facial, corporal e íntimo",
    desc: "Alivia picores, infecciones e irritaciones. Tiene propiedades astringentes, antiinflamatorias y relajantes. Ideal para uso facial, corporal o íntimo.",
    img: "assets/img/jabon-calendula-manzanilla.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-rosas-lavanda", cat: "jabones", name: "Jabón de Rosas y Lavanda",
    tagline: "Suavizante · Reconfortante",
    desc: "Hidrata a profundidad dejando la piel más suave y saludable. Alivia las pieles irritadas o con hipersensibilidad.",
    img: "assets/img/jabon-rosas-lavanda.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-cafe-miel", cat: "jabones", name: "Jabón de Café y Miel",
    tagline: "Anticelulítico · Vigorizante",
    desc: "Ayuda a combatir la celulitis, mejora la circulación y elimina las toxinas de la piel. Es antioxidante, hidratante, vigorizante y exfoliante.",
    img: "assets/img/jabon-cafe-miel.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-arcilla-verde", cat: "jabones", name: "Jabón de Arcilla Verde",
    tagline: "Detox · Control de grasa",
    desc: "Altamente beneficioso para tratar las impurezas del rostro y el exceso de grasa, combatiendo los molestos granitos y puntos negros.",
    img: "assets/img/jabon-arcilla-verde.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-arroz-perejil", cat: "jabones", name: "Jabón de Arroz y Perejil",
    tagline: "Iluminador · Uniforma el tono",
    desc: "Ilumina y empareja el tono de la piel, ayuda a cicatrizar, reduce el aspecto de los poros dilatados y previene la aparición de acné.",
    img: "assets/img/jabon-arroz-perejil.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "jabon-naranja-maracuya", cat: "jabones", name: "Jabón de Naranja y Maracuyá",
    tagline: "Exfoliante · Aroma frutal",
    desc: "Exfoliante, hidratante y nutritivo. Antioxidante, elimina los radicales libres y limpia los poros sin obstruirlos. Apto para todo tipo de piel.",
    img: "assets/img/jabon-naranja-maracuya.jpg",
    variants: [{ label: "55 g", price: 15000 }, { label: "120 g", price: 22000 }],
  },
  {
    id: "kit-mini-jabones", cat: "jabones", name: "Kit Mini Jabones",
    tagline: "4 barritas · Ideal para regalo",
    desc: "La mejor opción para empezar tu rutina facial: crea tu combinación según tu tipo de piel. Vienen 4 barritas de 12 g c/u. Perfecto como souvenir, evento o detalle empresarial.",
    img: "assets/img/kit-mini-jabones.jpg",
    variants: [{ label: "4 barritas · 12 g c/u", price: null }],
  },

  /* ---------------- FACIAL ---------------- */
  {
    id: "balsamo-labial", cat: "facial", name: "Bálsamo Labial",
    tagline: "Nutre y protege los labios",
    desc: "Nutre, suaviza y protege tus labios de la resequedad. Elaborado con aceites y mantecas vegetales que restauran la suavidad natural, con un acabado sedoso y sutil brillo saludable.",
    img: "assets/img/balsamo-labial.jpg",
    variants: [{ label: "10 g", price: 12000 }, { label: "30 g", price: 25000 }],
  },
  {
    id: "contorno-ojos", cat: "facial", name: "Contorno de Ojos Roll-On",
    tagline: "Reduce bolsas y ojeras",
    desc: "Hidrata, descongestiona y revitaliza la delicada zona del contorno ocular. Reduce bolsas y ojeras, suaviza líneas de expresión y aporta frescura instantánea en práctico formato roll-on.",
    img: "assets/img/contorno-ojos.jpg",
    variants: [{ label: "10 ml", price: 15000 }],
  },
  {
    id: "serum-hialuronico", cat: "facial", name: "Sérum de Ácido Hialurónico",
    tagline: "Colágeno · Vitamina B5",
    desc: "Promueve la creación de colágeno y elastina, previene y reduce las líneas de expresión y recupera la hidratación. Enriquecido con vitamina B5: ultraligero y fresco.",
    img: "assets/img/serum-hialuronico.jpg",
    variants: [{ label: "30 ml", price: 45000 }],
  },
  {
    id: "balsamo-desmaquillante", cat: "facial", name: "Bálsamo Desmaquillante",
    tagline: "Limpia sin resecar",
    desc: "Elimina suavemente el maquillaje y las impurezas mientras nutre y protege la piel. Disuelve incluso el maquillaje resistente al agua, dejando el rostro limpio, suave y radiante.",
    img: "assets/img/balsamo-desmaquillante.jpg",
    variants: [{ label: "120 g", price: 25000 }],
  },
  {
    id: "desmaquillante-aceite", cat: "facial", name: "Aceite Desmaquillante",
    tagline: "Aceites 100% puros · Zona de ojos",
    desc: "Elaborado con aceites vegetales 100% puros extraídos en frío, sin aditivos ni conservantes. Elimina suavemente los restos de maquillaje y es perfecto para la zona de los ojos.",
    img: "assets/img/desmaquillante.jpg",
    variants: [{ label: "30 ml", price: 26000 }],
  },

  /* ---------------- CORPORAL ---------------- */
  {
    id: "desodorante", cat: "corporal", name: "Desodorante Natural",
    tagline: "Sin aluminio · Con árbol de té",
    desc: "Elaborado con aceite de oliva extra virgen, cera candelilla, óxido de zinc, arcilla caolín, vitamina E, glicerina vegetal, piedra lumbre y aceites esenciales de árbol de té y lavanda.",
    img: "assets/img/desodorante.jpg",
    variants: [{ label: "30 cc", price: 16000 }, { label: "120 cc", price: 27000 }],
  },
  {
    id: "exfoliante-jabonoso", cat: "corporal", name: "Exfoliante Jabonoso de Café",
    tagline: "Aroma a café con vainilla",
    desc: "Elaborado con hidrolato, café orgánico, miel, aceite de almendras dulces, arroz, avena y vitamina E. Tiene un delicioso aroma a café con vainilla.",
    img: "assets/img/exfoliante-jabonoso.jpg",
    variants: [{ label: "250 ml", price: 30000 }],
  },
  {
    id: "crema-hidratante", cat: "corporal", name: "Crema Hidratante",
    tagline: "Facial y corporal · Varias fórmulas",
    desc: "Faciales: piel seca/normal/delicada o mixta/grasa/con acné. Corporales: colágeno, rosas y karité, o manzanilla, coco y vainilla. Nutrición profunda para cada tipo de piel.",
    img: "assets/img/crema-hidratante.jpg",
    variants: [{ label: "Facial · 120 ml", price: 29000 }, { label: "Corporal · 250 ml", price: 45000 }],
  },

  /* ---------------- CAPILAR ---------------- */
  {
    id: "champu-liquido", cat: "capilar", name: "Champú Líquido Reparador",
    tagline: "Romero, jengibre y cola de caballo",
    desc: "Indicado para todo tipo de cabello. Previene la caída y ayuda al crecimiento y fortalecimiento del cabello.",
    img: "assets/img/champu-liquido.jpg",
    variants: [{ label: "250 ml", price: 27000 }, { label: "500 ml", price: 42000 }],
  },
  {
    id: "acondicionador", cat: "capilar", name: "Acondicionador Coco & Vainilla",
    tagline: "Desenreda e hidrata",
    desc: "Desenreda fácilmente y devuelve la suavidad y el brillo a tu cabello. Queda profundamente hidratado, suave y con un aroma irresistible. Ideal para un cabello manejable y saludable.",
    img: "assets/img/acondicionador.jpg",
    variants: [{ label: "250 ml", price: 25000 }, { label: "500 ml", price: 40000 }],
  },
  {
    id: "champu-solido", cat: "capilar", name: "Champú Sólido",
    tagline: "Biodegradable · Cero plástico",
    desc: "Indicado para todo tipo de cabello, respetuoso y biodegradable. Elaborado con aceites vegetales para que el cabello crezca fuerte, sano y con brillo.",
    img: "assets/img/champu-solido.jpg",
    variants: [{ label: "50 g", price: 18000 }, { label: "100 g", price: 27000 }],
  },

  /* ---------------- HOMBRES ---------------- */
  {
    id: "linea-hombres", cat: "hombres", name: "Línea de Hombres",
    tagline: "Afeitado · Barba · Cabello",
    desc: "Set masculino con crema o espuma de afeitar + brocha de madera, sérum fortalecedor e hidratante para barba y bigote, y cera para cabello y barba. Consíguelo completo o por unidad.",
    img: "assets/img/kit-hombres.jpg",
    variants: [
      { label: "Kit completo", price: 90000 },
      { label: "Crema de afeitar + brocha · 250 ml", price: 36000 },
      { label: "Sérum barba y bigote · 30 ml", price: 27000 },
      { label: "Cera cabello y barba · 120 g", price: 32000 },
    ],
  },

  /* ---------------- VERANO ---------------- */
  {
    id: "repelente", cat: "verano", name: "Repelente de Mosquitos Natural",
    tagline: "Citronela · Menta · Árbol de té",
    desc: "Repelente líquido para todo tipo de piel, incluso la sensible. Elaborado con citronela, limongrass, árbol de té, glicerina vegetal, vinagre de manzana e hidrolato de menta y limón. Previene las picaduras.",
    img: "assets/img/repelente.jpg",
    variants: [{ label: "120 ml", price: 15000 }],
  },
  {
    id: "crema-after-sun", cat: "verano", name: "Crema After Sun",
    tagline: "Calma y repara tras el sol",
    desc: "Calma la piel irritada y enrojecida, hidrata en profundidad y te protege de los rayos UV, reduciendo el riesgo de manchas y daño solar. Con aloe vera, manzanilla, coco y caléndula.",
    img: "assets/img/crema-after-sun.jpg",
    variants: [{ label: "100 ml", price: 25000 }],
  },
  {
    id: "brumas-faciales", cat: "verano", name: "Brumas Faciales",
    tagline: "Refresca y fija el maquillaje",
    desc: "Perfectas para refrescar tu rostro, fijar el maquillaje o como parte de tu skincare. Brisa natural (pepino y árbol de té) para piel mixta/grasa; Viento floral (rosas y manzanilla) para piel seca, normal o sensible.",
    img: "assets/img/brumas-faciales.jpg",
    variants: [{ label: "50 ml", price: 15000 }, { label: "120 ml", price: 23000 }],
  },
];
