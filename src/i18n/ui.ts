export type Lang = 'fr' | 'en';
export const langs: Lang[] = ['fr', 'en'];

/** Page paths in each language. Every page has its twin in the other language. */
export const paths = {
  home: { fr: '/', en: '/en/' },
  games: { fr: '/jeux/', en: '/en/games/' },
  studio: { fr: '/studio/', en: '/en/studio/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  legal: { fr: '/mentions-legales/', en: '/en/legal-notice/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
} as const;
export type PageKey = keyof typeof paths;

export const gamePath = (lang: Lang, slug: string) => `${paths.games[lang]}${slug}/`;

export const ui = {
  fr: {
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    nav: { games: 'Jeux', studio: 'Le studio', contact: 'Contact' },
    langSwitch: 'English',
    langSwitchLabel: 'Read this page in English',
    themeDark: 'Mode sombre',
    themeLight: 'Mode clair',
    footerTagline: 'Petits jeux mobiles à partager, comme un café entre amis.',
    footerNav: 'Liens utiles',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    homeLink: 'Accueil de Tikawa Studio',
    soon: 'Bientôt',
    soonOn: 'Bientôt sur',
    getOn: 'Disponible sur',
    seeGame: 'Voir la fiche',
    players: 'Joueurs',
    breadcrumb: "Fil d'Ariane",
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    nav: { games: 'Games', studio: 'Studio', contact: 'Contact' },
    langSwitch: 'Français',
    langSwitchLabel: 'Lire cette page en français',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
    footerTagline: 'Small mobile games to share, like coffee with friends.',
    footerNav: 'Useful links',
    legal: 'Legal notice',
    privacy: 'Privacy',
    homeLink: 'Tikawa Studio home',
    soon: 'Coming soon',
    soonOn: 'Coming soon to',
    getOn: 'Get it on',
    seeGame: 'See the game',
    players: 'Players',
    breadcrumb: 'Breadcrumb',
  },
} as const;
