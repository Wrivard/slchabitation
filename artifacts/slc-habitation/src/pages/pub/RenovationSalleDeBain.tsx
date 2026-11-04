import { PubLayout } from '@/components/pub/PubLayout';
import { newBathroomPhotos } from '@/lib/project-photos';
import { PubCTA } from '@/components/pub/PubCTA';
import {
  PubActionBar,
  PubSectionHeader,
  PubCard,
  PubCardBody,
  PubCardIcon,
  PubCardList,
  PubCardMedia,
  PubCardNumber,
  PubCardText,
  PubCardTitle,
  PubChecklist,
  PubGallery,
  PubHero,
  PubPhotoRow,
  PubProofBar,
  PubReviews,
  PubServiceArea,
} from '@/components/pub/PubShared';
import { FAQ, FAQList } from '@/components/pub/FAQ';
import {
  ShieldCheck, Star, Ruler, Lightbulb,
  ClipboardCheck, Wrench, Hammer, Droplets, MessageSquare, CalendarCheck, Check,
} from 'lucide-react';

const bDir = '/images/INT%C3%89RIEUR/Salle%20de%20Bain/';
const bathPhotos = {
  dark: {
    src: `${bDir}20250920_190401-p-1600.webp`,
    srcSet: `${bDir}20250920_190401-p-500.webp 500w, ${bDir}20250920_190401-p-800.webp 800w, ${bDir}20250920_190401-p-1600.webp 1600w`,
    alt: 'Salle de bain avec douche vitrée, vanité noire, mur sombre et plantes',
    width: 1600,
    height: 1200,
  },
  double: {
    src: `${bDir}20241030_163652-p-1600.webp`,
    srcSet: `${bDir}20241030_163652-p-500.webp 500w, ${bDir}20241030_163652-p-800.webp 800w, ${bDir}20241030_163652-p-1600.webp 1600w`,
    alt: 'Salle de bain avec double vanité en bois et bain',
    width: 1600,
    height: 1200,
  },
  wood: {
    src: `${bDir}IMG_9858-p-600.webp`,
    srcSet: `${bDir}IMG_9858-p-500.webp 500w, ${bDir}IMG_9858-p-600.webp 600w`,
    alt: 'Salle de bain avec vanité en bois et bain clair',
    width: 600,
    height: 800,
  },
};

const bathroomImages = {
  hero: { ...bathPhotos.dark, sizes: '100vw' },
  visit: { ...bathPhotos.wood, sizes: '(min-width: 1024px) 42vw, 100vw' },
  bright: { ...bathPhotos.double, sizes: '100vw' },
};

const heroThumbs = [
  { ...bathPhotos.dark, sizes: '160px' },
  { ...bathPhotos.double, sizes: '160px' },
  { ...bathPhotos.wood, sizes: '160px' },
];

const detailPhotos = [
  {
    src: `${bDir}20251024_145742-p-1200.webp`,
    srcSet: `${bDir}20251024_145742-p-500.webp 500w, ${bDir}20251024_145742-p-800.webp 800w, ${bDir}20251024_145742-p-1200.webp 1200w`,
    sizes: '(min-width: 768px) 33vw, 100vw',
    alt: 'Vanité blanche suspendue, miroir rond rétroéclairé et douche vitrée',
    width: 1200,
    height: 1600,
    caption: 'Lignes épurées et miroir lumineux',
    text: 'La vanité suspendue et le miroir rond rétroéclairé donnent une finition sobre et soignée.',
  },
  {
    src: `${bDir}20230410_141714-p-1200.webp`,
    srcSet: `${bDir}20230410_141714-p-500.webp 500w, ${bDir}20230410_141714-p-800.webp 800w, ${bDir}20230410_141714-p-1200.webp 1200w`,
    sizes: '(min-width: 768px) 33vw, 100vw',
    alt: 'Vanité en bois avec lavabos noirs, miroirs ronds et mur de céramique décorative',
    width: 1200,
    height: 1600,
    caption: 'Bois et céramique décorative',
    text: 'Le bois, les lavabos noirs et les miroirs ronds s’accordent avec le mur de céramique décorative.',
  },
  {
    src: `${bDir}20241219_152903-p-1200.webp`,
    srcSet: `${bDir}20241219_152903-p-500.webp 500w, ${bDir}20241219_152903-p-800.webp 800w, ${bDir}20241219_152903-p-1200.webp 1200w`,
    sizes: '(min-width: 768px) 33vw, 100vw',
    alt: 'Douche vitrée à cadre noir, grandes tuiles grises et rangement mural en bois',
    width: 1200,
    height: 1600,
    caption: 'Douche vitrée et grandes tuiles',
    text: 'La céramique grise, le cadre noir de la douche et le rangement en bois créent un ensemble coordonné.',
  },
];

const navItems = [
  { href: '#inclus', label: 'Ce qui est inclus' },
  { href: '#etapes', label: 'Comment ça se passe' },
  { href: '#finitions', label: 'Les finitions' },
  { href: '#visite', label: 'La visite' },
  { href: '#avis', label: 'Avis' },
  { href: '#realisations', label: 'Réalisations' },
  { href: '#faq', label: 'Questions' },
];

const reviews = [
  {
    quote: 'Plusieurs projets avec cette équipe et toujours ultra satisfaite! Fiable, à l’écoute, je recommande vivement!',
    author: 'Isabelle Baril',
  },
  {
    quote:
      'Excellente compagnie, service professionnel et soucis du détails! Merci a votre équipe pour vos bon conseil. Je recommande a tous pour la réalisation de vos projet!',
    author: 'Mélodie Binette',
  },
  {
    quote:
      'Magnifique travail de l’équipe SLC Habitation. Nous avions un projet complexe d’agrandissement et de rénovation d’une vieille maison avec plusieurs défis! Ils ont fait un travail exceptionnel!!! Un gros merci pour votre patience et votre professionnalisme! Je recommande sans hésiter!',
    author: 'Johanne Duguay',
  },
];

const serviceCities = [
  'Laval',
  'Saint-Eustache',
  'Terrebonne',
  'Sainte-Thérèse',
  'Rosemère',
  'Mirabel',
  'Boisbriand',
  'Blainville',
  'Saint-Jérôme',
];

const bathroomGallery = [
  ...newBathroomPhotos,
  {
    ...bathPhotos.dark,
    sizes: '(min-width: 768px) 55vw, 100vw',
    caption: 'Douche vitrée, vanité noire et mur sombre',
    category: 'Rénovation de salle de bain',
    project: 'Douche vitrée et vanité noire',
  },
  {
    ...bathPhotos.double,
    sizes: '(min-width: 768px) 45vw, 100vw',
    caption: 'Double vanité en bois et bain',
    category: 'Rénovation de salle de bain',
    project: 'Double vanité en bois',
  },
  {
    ...bathPhotos.wood,
    sizes: '(min-width: 768px) 45vw, 100vw',
    caption: 'Vanité en bois et bain clair',
    category: 'Rénovation de salle de bain',
    project: 'Vanité en bois',
  },
];

const includedCards = [
  {
    icon: Hammer,
    title: 'La démolition et la préparation',
    points: ['Retrait de l’ancienne salle de bain', 'Protection du reste de la maison', 'Plancher et murs remis d’aplomb'],
    image: {
      src: '/images/INT%C3%89RIEUR/Salle%20de%20Bain/20241030_163652-p-800.webp',
      alt: 'Salle de bain lumineuse avec double vanité en bois, grande fenêtre et bain',
      width: 800,
      height: 600,
    },
  },
  {
    icon: Wrench,
    title: 'La plomberie et la ventilation',
    points: ['Douche, bain, toilette, vanité', 'Membrane étanche dans la douche', 'Ventilateur évacué vers l’extérieur'],
    image: {
      src: '/images/INT%C3%89RIEUR/Salle%20de%20Bain/20250920_190401-p-800.webp',
      alt: 'Salle de bain avec grande douche vitrée, vanité noire, touches de bois et plantes',
      width: 800,
      height: 600,
    },
  },
  {
    icon: Droplets,
    title: 'La céramique et les finitions',
    points: ['Céramique au sol et aux murs', 'Vanité, miroir, robinetterie', 'Éclairage, prises et peinture'],
    image: {
      src: '/images/INT%C3%89RIEUR/Salle%20de%20Bain/IMG_9858-p-600.webp',
      alt: 'Salle de bain aux surfaces claires avec vanité en bois et bain',
      width: 600,
      height: 800,
    },
  },
];

const steps = [
  {
    icon: MessageSquare,
    title: 'Vous nous écrivez',
    text: 'Un formulaire de 3 étapes. Nous vous répondons sous 48 heures.',
  },
  {
    icon: Ruler,
    title: 'Nous venons voir',
    text: 'La visite est sans frais. Nous mesurons la pièce et notons ce qui doit changer.',
  },
  {
    icon: ClipboardCheck,
    title: 'Vous recevez votre soumission',
    text: 'Les travaux prévus y sont détaillés. La soumission est sans frais.',
  },
  {
    icon: CalendarCheck,
    title: 'On réalise les travaux',
    text: 'Une équipe, un ordre de travail clair, de la démolition aux finitions.',
  },
];

const visitPoints = [
  { title: 'L’eau', text: 'Où sont l’entrée d’eau et le drain, et jusqu’où on peut les déplacer.' },
  { title: 'Le plancher', text: 'L’état du sous-plancher et le sens des solives.' },
  { title: 'L’air', text: 'Le ventilateur, son parcours vers l’extérieur et les traces d’humidité.' },
  { title: 'L’électricité', text: 'Les prises, l’éclairage et le panneau, surtout pour un plancher chauffant.' },
];

const visitChecklist = [
  'Ce qui vous dérange aujourd’hui',
  'Des photos ou des idées que vous aimez',
  'Bain, douche ou les deux',
  'Votre budget approximatif',
];

const faqs = [
  {
    question: 'Combien coûte une rénovation de salle de bain?',
    answer: 'Le prix dépend de la grandeur de la pièce, des matériaux et des travaux de plomberie nécessaires. Nous venons voir la pièce, puis nous vous remettons une soumission détaillée. La visite et l’estimation sont sans frais.',
  },
  {
    question: 'Combien de temps dure le chantier?',
    answer: 'Cela varie d’un projet à l’autre. Nous vous donnons l’échéancier avec votre soumission, une fois la visite faite.',
  },
  {
    question: 'Peut-on déplacer la toilette, le bain ou la douche?',
    answer: 'Souvent oui. Tout dépend de la position du drain et de la structure du plancher. Nous le vérifions pendant la visite avant de vous confirmer le plan.',
  },
  {
    question: 'Peut-on remplacer le bain par une grande douche?',
    answer: 'Oui, c’est une demande fréquente. Nous regardons l’espace disponible, le drain et l’étanchéité à prévoir, puis nous vous proposons ce qui entre dans la pièce.',
  },
  {
    question: 'Est-ce que vous vous occupez de tout?',
    answer: 'Oui. Démolition, plomberie, ventilation, électricité, céramique et finitions sont coordonnées par notre équipe. SLC Habitation détient la licence RBQ 8351-9033-59 et cumule 25 ans d’expérience.',
  },
];

export default function RenovationSalleDeBainPub() {
  return (
    <PubLayout navItems={navItems}>
      {/* HERO */}
      <PubHero
        label="Entrepreneur en rénovation"
        title="Rénovation de salle de bain sur la Rive-Nord"
        intro="Nous venons voir votre salle de bain, puis nous vous remettons votre soumission."
        badges={[
          { icon: Star, text: '19 avis Google 5 étoiles' },
          { icon: ShieldCheck, text: 'Licence RBQ : 8351-9033-59' },
        ]}
        action={<PubCTA service="renovation-salle-de-bain" size="lg" testId="button-hero-cta">Obtenir ma soumission sans frais</PubCTA>}
        image={bathroomImages.hero}
        objectPosition="center 40%"
        thumbs={heroThumbs}
        thumbsLabel="Salles de bain réalisées"
      />

      <PubProofBar />

      {/* CE QUI EST INCLUS */}
      <section id="inclus" className="pub-section-grid scroll-mt-20 py-16 md:py-20">
        <div className="container-large mx-auto max-w-7xl px-6">
          <PubSectionHeader
            className="mb-12 max-w-3xl"
            kicker="Ce qui est inclus"
            title="Une salle de bain refaite au complet, par une seule équipe"
            description="Vous n’avez pas à engager un plombier, un électricien et un céramiste chacun de leur côté. Nous nous occupons de tout."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {includedCards.map(({ icon: Icon, title, points, image }) => (
              <PubCard key={title}>
                <PubCardMedia src={image.src} alt={image.alt} width={image.width} height={image.height} />
                <PubCardBody>
                  <PubCardIcon icon={Icon} />
                  <PubCardTitle>{title}</PubCardTitle>
                  <PubCardList items={points} />
                </PubCardBody>
              </PubCard>
            ))}
          </div>

          <PubActionBar
            className="mt-10"
            note="Visite et estimation sans frais, réponse sous 48 heures."
            action={<PubCTA service="renovation-salle-de-bain" testId="button-inclus-cta">Obtenir ma soumission sans frais</PubCTA>}
          />
        </div>
      </section>

      {/* COMMENT ÇA SE PASSE */}
      <section id="etapes" className="pub-section-muted scroll-mt-20 border-y border-border py-16 md:py-20">
        <div className="container-large mx-auto max-w-7xl px-6">
          <PubSectionHeader
            className="mb-12 max-w-3xl"
            kicker="Comment ça se passe"
            title="Quatre étapes simples"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <PubCard key={title}>
                <PubCardBody>
                  <PubCardNumber icon={Icon}>{`0${index + 1}`}</PubCardNumber>
                  <PubCardTitle rule>{title}</PubCardTitle>
                  <PubCardText>{text}</PubCardText>
                </PubCardBody>
              </PubCard>
            ))}
          </div>

          <PubActionBar
            className="mt-10"
            note="Plus de 500 projets complétés, 19 avis Google 5 étoiles."
            action={<PubCTA service="renovation-salle-de-bain" testId="button-etapes-cta">Obtenir ma soumission sans frais</PubCTA>}
          />
        </div>
      </section>

      {/* LES FINITIONS */}
      <PubPhotoRow
        id="finitions"
        kicker="Les finitions"
        title="Le détail qui change une salle de bain"
        description="Ces trois photos viennent de salles de bain que nous avons livrées. Voici ce qu’on y remarque de près."
        items={detailPhotos}
      />

      {/* LA VISITE */}
      <section id="visite" className="pub-section-grid scroll-mt-20 py-16 md:py-20">
        <div className="container-large mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="lg:col-span-7">
              <PubSectionHeader
                className="mb-8 max-w-xl"
                kicker="La visite"
                title="Ce que nous regardons chez vous"
                description="La visite est sans frais. Elle sert à chiffrer votre projet correctement."
              />
              <div className="pub-visit-points">
                {visitPoints.map((item) => (
                  <div key={item.title} className="pub-visit-point">
                    <h3 className="pub-visit-point__title">{item.title}</h3>
                    <p className="pub-visit-point__text">{item.text}</p>
                  </div>
                ))}
              </div>

              <PubChecklist
                className="pub-visit-checklist"
                icon={Lightbulb}
                title="À préparer pour la visite"
                items={visitChecklist}
              />
            </div>
            <div className="pub-visit-panel lg:col-span-5">
              <div className="pub-visit-panel__media aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto">
                <img src={bathroomImages.visit.src} srcSet={bathroomImages.visit.srcSet} sizes={bathroomImages.visit.sizes} alt={bathroomImages.visit.alt} width={bathroomImages.visit.width} height={bathroomImages.visit.height} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AVIS */}
      <PubReviews
        title="Ce que les propriétaires écrivent sur Google"
        description="19 avis Google, tous 5 étoiles. En voici trois, laissés par des clients de SLC Habitation."
        items={reviews}
      />

      {/* GALERIE */}
      <PubGallery
        id="realisations"
        surface="muted"
        kicker="Salles de bain réalisées"
        title="Des salles de bain terminées par notre équipe"
        description="Quelques projets menés de la démolition aux finitions, parmi les 500 réalisés depuis 25 ans."
        images={bathroomGallery}
      />

      {/* FAQ */}
      <section id="faq" className="pub-section-muted scroll-mt-20 py-16 md:py-20">
        <div className="container-large mx-auto max-w-4xl px-6">
          <PubSectionHeader
            className="mx-auto text-center mb-16 max-w-3xl"
            kicker="Questions fréquentes"
            title="Ce que les propriétaires nous demandent"
          />
          <FAQList>
            {faqs.map((faq) => <FAQ key={faq.question} question={faq.question} answer={faq.answer} />)}
          </FAQList>
        </div>
      </section>

      {/* ZONE DESSERVIE */}
      <PubServiceArea
        cities={serviceCities}
        note="Votre municipalité n’est pas dans la liste? Écrivez-nous, nous vous dirons si nous nous déplaçons chez vous."
      />

      {/* CTA FOOTER */}
      <section data-sticky-hide className="pub-section-dark relative isolate overflow-hidden py-20 text-white md:py-24">
        <img
          src={bathroomImages.bright.src}
          srcSet={bathroomImages.bright.srcSet}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1600}
          height={1200}
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-secondary/85" />
        <div className="container-large relative mx-auto max-w-3xl px-6 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-primary">
            <Check className="h-8 w-8 text-white" />
          </div>
          <h2 className="mb-5 font-bold">Prêt à recevoir votre soumission?</h2>
          <p className="mx-auto mb-9 max-w-2xl text-base leading-relaxed text-gray-200 md:text-[1.0625rem]">Dites-nous ce que vous voulez changer dans votre salle de bain. Réponse sous 48 heures, visite sans frais.</p>
          <PubCTA service="renovation-salle-de-bain" size="lg" testId="button-bottom-cta">Demander ma soumission sans frais</PubCTA>
        </div>
      </section>
    </PubLayout>
  );
}
