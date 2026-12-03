// The two design-system proposals, as the switcher and the /design-system/ page show them.
// Hex values mirror src/styles/tokens.css (the swatches themselves are drawn from the tokens).
// Once one is chosen, delete this file, DsSwitcher.astro and the design-system page
// (see README, « Choisir la proposition »).
import type { Proposal, Theme } from '../scripts/inline';

export const names: Record<Proposal, string> = { nuit: 'Nuit Torréfiée', doux: 'Matin Doux' };
export const themeNames: Record<Theme, string> = { light: 'Clair', dark: 'Sombre' };

/** A colour of the palette; token is the CSS variable that draws its swatch. */
export interface Swatch { name: string; hex: string; token: string; role: string; }

export interface ProposalInfo {
  id: Proposal;
  name: string;
  mood: string;
  pitch: string;
  references: string;
  display: string;
  body: string;
  /** The mode the proposal was drawn for; the other one is derived from it. */
  native: Theme;
  modes: Record<Theme, { mood: string; palette: Swatch[] }>;
  traits: string[];
  forWhom: string;
}

export const proposalInfo: ProposalInfo[] = [
  {
    id: 'nuit', name: names.nuit, mood: 'Premium · contrasté · gamer',
    pitch: 'Des lueurs caramel et violettes, des panneaux en verre dépoli et un léger grain. Les captures des jeux ressortent sur le fond sombre. En clair, le fond devient crème et les lueurs passent en reflets chauds.',
    references: 'Pages de lancement de consoles et d’éditeurs de jeux.',
    display: 'Unbounded, 700', body: 'Inter, 400 et 600',
    native: 'dark',
    modes: {
      dark: {
        mood: 'La salle de jeu, lumières tamisées',
        palette: [
          { name: 'Torréfié', hex: '#0E0A09', token: 'bg', role: 'Fond' },
          { name: 'Lait', hex: '#FBEFE3', token: 'ink', role: 'Texte' },
          { name: 'Braise', hex: '#FF6A3D', token: 'primary', role: 'Action (dégradé caramel → braise)' },
          { name: 'Caramel', hex: '#FFB547', token: 'hl-1', role: 'Lueurs, mots en couleur' },
          { name: 'Lavande', hex: '#A594FF', token: 'accent', role: 'Lueur secondaire' },
        ],
      },
      light: {
        mood: 'Le même éclat, en plein jour',
        palette: [
          { name: 'Crème', hex: '#FBF5EE', token: 'bg', role: 'Fond' },
          { name: 'Torréfié', hex: '#1A1210', token: 'ink', role: 'Texte' },
          { name: 'Braise', hex: '#FF6A3D', token: 'primary', role: 'Action (même dégradé)' },
          { name: 'Caramel brûlé', hex: '#D9600F', token: 'hl-1', role: 'Mots en couleur' },
          { name: 'Lavande', hex: '#A594FF', token: 'accent', role: 'Reflets' },
        ],
      },
    },
    traits: ['Dégradés et lueurs autour des éléments actifs', 'Bordures fines translucides', 'Titres larges et géométriques', 'Grain discret sur le héros'],
    forWhom: 'Le plus « jeu vidéo », qui valorise les captures. Son mode clair le rend plus accueillant pour un public senior.',
  },
  {
    id: 'doux', name: names.doux, mood: 'Aéré · doux · rassurant',
    pitch: 'Beaucoup d’espace, un pastel par bloc, de grands arrondis et des ombres légères. La typo ronde se lit facilement à tout âge. En sombre, les pastels passent au chocolat, au cuivre et à la sauge.',
    references: 'Applis de bien-être et d’apprentissage, éditions jeunesse.',
    display: 'Fredoka, 600', body: 'Figtree, 400 et 700',
    native: 'light',
    modes: {
      light: {
        mood: 'Un matin au soleil',
        palette: [
          { name: 'Lin', hex: '#F7F3EE', token: 'bg', role: 'Fond' },
          { name: 'Cacao', hex: '#2A211D', token: 'ink', role: 'Texte, boutons' },
          { name: 'Terracotta', hex: '#CF4529', token: 'accent', role: 'Accent' },
          { name: 'Pêche', hex: '#FFE1D3', token: 'tint-peach', role: 'Pastel' },
          { name: 'Menthe', hex: '#DFF1E7', token: 'tint-mint', role: 'Pastel' },
        ],
      },
      dark: {
        mood: 'Une soirée au coin du feu',
        palette: [
          { name: 'Moka', hex: '#1B1714', token: 'bg', role: 'Fond' },
          { name: 'Lait d’avoine', hex: '#F5EDE5', token: 'ink', role: 'Texte, boutons' },
          { name: 'Corail', hex: '#FF8466', token: 'accent', role: 'Accent' },
          { name: 'Cuivre', hex: '#43302A', token: 'tint-peach', role: 'Pastel' },
          { name: 'Sauge', hex: '#22352C', token: 'tint-mint', role: 'Pastel' },
        ],
      },
    },
    traits: ['Rayons de 32 à 44 px', 'Aucune bordure, ombres très douces', 'Un pastel par bloc', 'Typo ronde, la plus proche de la mascotte'],
    forWhom: 'Le plus accessible et apaisant. Moins percutant en miniature sur les réseaux.',
  },
];
