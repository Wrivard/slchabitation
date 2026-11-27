/** Owner-supplied project photography, shared by the portfolio and services. */
export function projectPhoto(
  id: string,
  width: number,
  height: number,
  category: string,
  caption: string,
  alt: string,
  inProgress = false,
) {
  const path = `/images/projets/${id}`;
  return {
    id,
    src: `${path}-p-800.webp`,
    fullSrc: `${path}.webp`,
    srcSet: [
      ...(width > 500 ? [`${path}-p-500.webp 500w`] : []),
      ...(width > 800 ? [`${path}-p-800.webp 800w`] : []),
      `${path}.webp ${width}w`,
    ].join(', '),
    sizes: '(min-width: 768px) 45vw, 100vw',
    width,
    height,
    category,
    caption,
    project: caption,
    alt,
    inProgress,
  };
}

export const newKitchenPhotos = [
  projectPhoto(
    'cuisine-salle-a-manger', 1600, 1200, 'Rénovation de cuisine',
    'Cuisine et salle à manger lumineuses',
    'Cuisine en bois et blanc avec îlot, dosseret de pierre et salle à manger ouverte sur de grandes fenêtres',
  ),
  projectPhoto(
    'cuisine-noire-bois', 1600, 1067, 'Rénovation de cuisine',
    'Armoires noires et îlot en bois',
    'Cuisine avec armoires noires, îlot en bois, comptoirs blancs et suspensions noires et dorées',
  ),
];

export const newBathroomPhotos = [
  projectPhoto(
    'salle-de-bain-champetre', 1600, 1200, 'Rénovation de salle de bain',
    'Salle de bain champêtre',
    'Salle de bain avec bain sur pattes, poutres en bois, lambris blanc et céramique à motifs noirs et blancs',
  ),
  projectPhoto(
    'salle-de-bain-vanite-bois', 1536, 2048, 'Rénovation de salle de bain',
    'Vanité et rangement en bois',
    'Salle de bain avec vanité en bois, comptoir noir, armoire assortie et miroir éclairé',
  ),
  projectPhoto(
    'salle-de-bain-bois-blanc', 960, 720, 'Rénovation de salle de bain',
    'Bois et blanc dans la salle de bain',
    'Vanité en bois avec lavabo blanc, armoire miroir et surfaces murales claires',
  ),
];

export const livingRoomPhoto = projectPhoto(
  'salon-poutres-foyer', 1600, 1200, 'Rénovation intérieure',
  'Salon avec poutres et foyer — travaux en cours',
  'Salon en cours de rénovation avec plafond cathédrale, poutres en bois, foyer en pierre et matériel de chantier',
  true,
);

export const newProjectPhotos = [
  ...newKitchenPhotos,
  ...newBathroomPhotos,
  livingRoomPhoto,
];

export type ProjectPhoto = (typeof newProjectPhotos)[number];
