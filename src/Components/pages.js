// Sections shown in the menu.
export const MENU_PAGES = [
  { id: 'about', icon: 'user', label: 'navbar-option-1', shortLabel: 'navbar-short-1' },
  { id: 'curriculum', icon: 'file', label: 'navbar-option-2', shortLabel: 'navbar-short-2' },
  { id: 'skills', icon: 'code', label: 'navbar-option-3', shortLabel: 'navbar-short-3' },
  { id: 'portfolio', icon: 'folder', label: 'navbar-option-4', shortLabel: 'navbar-short-4' },
  { id: 'resources', icon: 'bookmark', label: 'navbar-option-5', shortLabel: 'navbar-short-5' },
  { id: 'contact', icon: 'email', label: 'navbar-option-6', shortLabel: 'navbar-short-6' },
];

// Every section with its own address. The tab title comes from its label.
export const PAGES = [...MENU_PAGES, { id: 'privacy', label: 'privacy-title' }];

export const DEFAULT_PAGE = 'about';

export const getPathForPage = (page) => `/portfolio/${page}`;
