import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DEFAULT_PAGE, PAGES, getPathForPage } from './pages';
import { PageContext } from './usePageContext';

const getPageFromUrl = () => {
  const [base, section] = window.location.pathname.split('/').filter(Boolean);
  const page = section?.toLowerCase();

  return base === 'portfolio' && PAGES.some(({ id }) => id === page) ? page : DEFAULT_PAGE;
};

export const PageProvider = ({ children }) => {
  const { t } = useTranslation();
  const [activePage, setPage] = useState(getPageFromUrl);
  const shouldFocusTitle = useRef(false);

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

  const pageTitle = t(PAGES.find(({ id }) => id === activePage).label);

  useEffect(() => {
    document.title = `${pageTitle} | Fredy Quintero`;
  }, [pageTitle]);

  // Moving focus to the title tells screen readers that the section changed.
  useEffect(() => {
    if (!shouldFocusTitle.current) return;
    shouldFocusTitle.current = false;
    document.querySelector('article.active .article-title')?.focus({ preventScroll: true });
  }, [activePage]);

  const setActivePage = (page) => {
    if (page !== activePage) {
      window.history.pushState({}, '', getPathForPage(page));
      shouldFocusTitle.current = true;
      setPage(page);
    }
    window.scrollTo(0, 0);
  };

  return <PageContext.Provider value={{ activePage, setActivePage }}>{children}</PageContext.Provider>;
};

PageProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
