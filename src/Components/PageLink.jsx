import PropTypes from 'prop-types';
import { getPathForPage } from './pages';
import { usePageContext } from './usePageContext';

// A real link to a section, so it can be copied or opened in another tab.
const PageLink = ({ page, children, ...props }) => {
  const { activePage, setActivePage } = usePageContext();

  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setActivePage(page);
  };

  return (
    <a
      {...props}
      href={getPathForPage(page)}
      aria-current={activePage === page ? 'page' : undefined}
      onClick={handleClick}
    >
      {children}
    </a>
  );
};

PageLink.propTypes = {
  page: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default PageLink;
