// Tus redes sociales. Para añadir o quitar una, edita esta lista.
// `color` es el color de la marca (se usa en el borde, el brillo y el icono al pasar el ratón).

export interface Red {
  nombre: string;
  usuario: string;
  url: string;
  icono: string;
  color: string;
}

export const redes: Red[] = [
  { nombre: "Instagram", usuario: "@sylenthmen", url: "https://www.instagram.com/sylenthmen/", icono: "/instagram.svg", color: "#E1306C" },
  { nombre: "TikTok", usuario: "@sylenthmen", url: "https://www.tiktok.com/@sylenthmen", icono: "/tiktok.svg", color: "#25F4EE" },
  { nombre: "YouTube", usuario: "@sylenthmen", url: "https://www.youtube.com/@sylenthmen", icono: "/youtube.svg", color: "#FF0000" },
  { nombre: "Twitch", usuario: "sylenthmen", url: "https://www.twitch.tv/sylenthmen", icono: "/twitch.svg", color: "#9146FF" },
  { nombre: "Spotify", usuario: "Artista", url: "https://open.spotify.com/intl-es/artist/5srgKJwPk1Fo70Uj5Kbrpl", icono: "/spotify.svg", color: "#1DB954" },
  { nombre: "SoundCloud", usuario: "sylenthmen", url: "https://soundcloud.com/sylenthmen", icono: "/soundcloud.svg", color: "#FF5500" },
  { nombre: "X (Twitter)", usuario: "@sylenthmen", url: "https://twitter.com/sylenthmen", icono: "/x.svg", color: "#1D9BF0" },
  { nombre: "Facebook", usuario: "sylenthmen", url: "https://www.facebook.com/sylenthmen", icono: "/facebook.svg", color: "#1877F2" },
  { nombre: "Patreon", usuario: "sylenthmen", url: "https://www.patreon.com/sylenthmen", icono: "/patreon.svg", color: "#FF424D" },
  { nombre: "GitHub", usuario: "SylenthMen", url: "https://github.com/SylenthMen", icono: "/github.svg", color: "#8B5CF6" },
  { nombre: "LinkedIn", usuario: "sylenthmen", url: "https://www.linkedin.com/in/sylenthmen/", icono: "/linkedin.svg", color: "#0A66C2" },
];
