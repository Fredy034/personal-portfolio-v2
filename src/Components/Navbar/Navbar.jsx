import { useTranslation } from 'react-i18next';
import Icon from '../Icon';
import PageLink from '../PageLink';
import { MENU_PAGES } from '../pages';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <nav className={styles.navbar} aria-label={t('navbar-label')}>
      <ul className={styles.navbarList}>
        {MENU_PAGES.map((page) => (
          <li key={page.id}>
            <PageLink page={page.id} className={styles.navbarLink}>
              <Icon name={page.icon} />
              <span className={styles.navbarShort}>{t(page.shortLabel)}</span>
              <span className={styles.navbarFull}>{t(page.label)}</span>
            </PageLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
