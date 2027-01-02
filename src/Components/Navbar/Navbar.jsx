import { useTranslation } from 'react-i18next';
import Icon from '../Icon';
import PageLink from '../PageLink';
import { MENU_PAGES } from '../pages';
import './Navbar.css';

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <nav className='navbar' aria-label={t('navbar-label')}>
      <ul className='navbar-list'>
        {MENU_PAGES.map((page) => (
          <li key={page.id} className='navbar-item'>
            <PageLink page={page.id} className='navbar-link'>
              <Icon name={page.icon} />
              <span className='navbar-short'>{t(page.shortLabel)}</span>
              <span className='navbar-full'>{t(page.label)}</span>
            </PageLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
