// Páginas y productos que te funcionan. Edita esta lista para cambiar la vista "Recomendados".
//
// Campos:
//   titulo       nombre del producto o página
//   descripcion  por qué lo recomiendas (1–2 frases)
//   url          opcional, enlace (puede ser de afiliado). Sin url la tarjeta no es clicable
//   categoria    se usa para los filtros; las categorías se generan solas
//   emoji        se muestra si no hay `imagen`
//   imagen       opcional, ruta en /public (ej. "/recomendados/serum.png") o URL
//   codigo       opcional, código de descuento con botón para copiarlo
//   destacado    opcional, lo marca con "Favorito" y lo pone primero
//
// ⚠️ Los de abajo son EJEMPLOS: cámbialos por los tuyos.

export interface Recomendado {
  titulo: string;
  descripcion: string;
  url?: string;
  categoria: string;
  emoji?: string;
  imagen?: string;
  codigo?: string;
  destacado?: boolean;
}

export const recomendados: Recomendado[] = [
  {
    titulo: "Fl Studio",
    descripcion: "El DAW con el que produzco todo. Rápido para bocetar ideas y muy bueno en directo.",
    categoria: "Software",
    emoji: "🎛️",
    destacado: true,
  },
  {
    titulo: "Splice",
    descripcion: "Samples y presets por suscripción. Me ahorra horas buscando sonidos.",
    categoria: "Software",
    emoji: "🥁",
  },
  {
    titulo: "Audífonos de estudio",
    descripcion: "Los que uso para mezclar: sonido plano y cómodos para sesiones largas.",
    categoria: "Equipo",
    emoji: "🎧",
  },
  {
    titulo: "Controlador MIDI",
    descripcion: "Compacto, cabe en cualquier escritorio y funciona sin drivers.",
    categoria: "Equipo",
    emoji: "🎹",
  },
  {
    titulo: "Notion",
    descripcion: "Organizo lanzamientos, ideas de canciones y contenido para redes.",
    categoria: "Productividad",
    emoji: "🗂️",
  },
  {
    titulo: "Canva",
    descripcion: "Portadas, miniaturas y posts en minutos, sin abrir Photoshop.",
    categoria: "Productividad",
    emoji: "🎨",
  },
];
