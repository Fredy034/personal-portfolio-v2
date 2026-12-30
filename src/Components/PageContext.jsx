import PropTypes from 'prop-types';
import { createContext, useContext, useEffect, useState } from 'react';

const PageContext = createContext();

// Sections that can be opened by address. Keep in sync with the Navbar options.
const PAGES = ['about', 'curriculum', 'skills', 'portfolio', 'resources'];
const DEFAULT_PAGE = 'about';

const getPathForPage = (page) => `/portfolio/${page}`;

const getPageFromUrl = () => {
  const [base, section] = window.location.pathname.split('/').filter(Boolean);
  const page = section?.toLowerCase();

  return base === 'portfolio' && PAGES.includes(page) ? page : DEFAULT_PAGE;
};

export const PageProvider = ({ children }) => {
  const [activePage, setPage] = useState(getPageFromUrl);

  useEffect(() => {
    const syncPageWithUrl = () => {
      const page = getPageFromUrl();
      const path = getPathForPage(page);

      // Correct unknown addresses in place, so Back does not return to them.
      if (window.location.pathname !== path) {
        window.history.replaceState({}, '', path);
      }
      setPage(page);
    };

    syncPageWithUrl();
    window.addEventListener('popstate', syncPageWithUrl);
    return () => window.removeEventListener('popstate', syncPageWithUrl);
  }, []);

  const setActivePage = (page) => {
    const path = getPathForPage(page);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setPage(page);
  };

  return <PageContext.Provider value={{ activePage, setActivePage }}>{children}</PageContext.Provider>;
};

PageProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const usePageContext = () => useContext(PageContext);
