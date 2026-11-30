/**
 * ============================================================================
 *  POSITIONS GOOGLE MAPS — LES 2 POINTS DE VENTE
 * ============================================================================
 *
 *  C'EST ICI qu'on ajoute / corrige la localisation exacte de chaque resto.
 *
 *  Comment récupérer une position exacte sur Google Maps :
 *   1. Ouvrir https://www.google.com/maps et chercher le lieu
 *      (ex. « Bulle de l'Évasion Lomé ») ou cliquer directement sur le repère.
 *   2. Faire un clic droit (ou un appui long sur téléphone) sur le repère :
 *      les coordonnées s'affichent en haut de la fiche, du type
 *      6.174321, 1.218765
 *   3. Coller ces deux nombres dans `mapsQuery` ci-dessous, séparés par une
 *      virgule : mapsQuery: "6.174321, 1.218765"
 *
 *  Tant que des coordonnées ne sont pas collées, on peut laisser une adresse
 *  texte (ex. "Bulle de l'Évasion, Amadahomé, Lomé") : Google Maps fera la
 *  recherche avec ce texte.
 *
 *  Rien d'autre à modifier : la carte, le bouton « Itinéraire » et le bouton
 *  « Commander ici » se mettent à jour automatiquement.
 * ============================================================================
 */

export type RestaurantLocation = {
  /** Identifiant interne, sans importance pour l'affichage. */
  id: string;
  /** Nom affiché en gros dans la carte. */
  name: string;
  /** Repère visible sous le nom (bar, rue, quartier…). */
  landmark: string;
  /** Horaires affichés. */
  hours: string;
  /**
   * Position Google Maps : "lat,lng" (ex. "6.174321, 1.218765")
   * ou une adresse texte (ex. "Bulle de l'Évasion, Amadahomé, Lomé").
   */
  mapsQuery: string;
  /** Message WhatsApp pré-rempli pour ce point de vente. */
  waMsg: string;
};

export const locations: RestaurantLocation[] = [
  {
    id: "amadahome",
    name: "Amadahomé CAP",
    landmark: "Amadahomé CAP — bar resto Bulle de l'Évasion",
    hours: "Tous les jours, du soir jusqu'à tard",
    // ⬇️ Remplacer par "latitude, longitude" pour une position exacte.
    mapsQuery: "Bulle de l'Évasion, Amadahomé, Lomé, Togo",
    waMsg: "Bonjour ! Je souhaite commander au point Amadahomé CAP.",
  },
  {
    id: "agoe",
    name: "Agoè",
    landmark: "Agoè Démakpoé — bar Le Jardin",
    hours: "Tous les jours, du soir jusqu'à tard",
    // ⬇️ Remplacer par "latitude, longitude" pour une position exacte.
    mapsQuery: "Le Jardin, Agoè Démakpoé, Lomé, Togo",
    waMsg: "Bonjour ! Je souhaite commander au point Agoè.",
  },
];

const enc = (value: string) => encodeURIComponent(value);

/** Carte intégrée affichée sur le site (aucune clé API nécessaire). */
export const mapsEmbedUrl = (loc: RestaurantLocation) =>
  `https://www.google.com/maps?q=${enc(loc.mapsQuery)}&z=17&output=embed`;

/** Lien « Itinéraire » : ouvre Google Maps avec le trajet depuis la position du client. */
export const mapsDirectionsUrl = (loc: RestaurantLocation) =>
  `https://www.google.com/maps/dir/?api=1&destination=${enc(loc.mapsQuery)}`;

/** Lien « Voir sur Google Maps » (fiche du lieu). */
export const mapsSearchUrl = (loc: RestaurantLocation) =>
  `https://www.google.com/maps/search/?api=1&query=${enc(loc.mapsQuery)}`;
