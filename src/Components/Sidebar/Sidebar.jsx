import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { translateContacts } from '../../helpers/translate';
import Icon from '../Icon';
import styles from './Sidebar.module.css';
import { ContactData, SocialData } from './sidebarData';

const AVAILABILITY = {
  free: { className: styles.free, label: 'sidebar-availability-1' },
  busy: { className: styles.busy, label: 'sidebar-availability-2' },
  limited: { className: styles.limited, label: 'sidebar-availability-3' },
};

const Sidebar = ({ isAvailable = 'busy' }) => {
  const { t, i18n } = useTranslation();
  const [isActive, setIsActive] = useState(false);

  const Contacts = translateContacts(ContactData, i18n.language);
  const availability = AVAILABILITY[isAvailable];

  useEffect(() => {
    const img = new window.Image();
    img.src = '/images/avatar/my-avatar-blink.webp';
  }, []);

  return (
    <aside className={`panel ${styles.sidebar}${isActive ? ` ${styles.expanded}` : ''}`} aria-label={t('sidebar-label')}>
      <div className={styles.sidebarInfo}>
        <figure className={styles.avatarBox}>
          <img className={styles.hoverHidden} src='/images/avatar/my-avatar.webp' alt='' width='150' height='150' />
          <img className={styles.hoverFlex} src='/images/avatar/my-avatar-blink.webp' alt='' width='150' height='150' />
        </figure>
        <div className={styles.infoContent}>
          <h1 className={styles.name}>Fredy Quintero</h1>
          <p className={styles.title}>{t('sidebar-title')}</p>
          <div className={styles.availabilityContainer}>
            <span className={`${styles.availabilityStatus} ${availability.className}`}></span>
            <span className={styles.availabilityTitle}>{t(availability.label)}</span>
          </div>
        </div>
        <button
          type='button'
          className={styles.infoMoreBtn}
          aria-expanded={isActive}
          aria-controls='sidebar-contacts'
          onClick={() => setIsActive(!isActive)}
        >
          <span>{t(isActive ? 'sidebar-option-1' : 'sidebar-option-2')}</span>
          <Icon name={isActive ? 'chevronUp' : 'chevronDown'} />
        </button>
      </div>
      <div className={styles.sidebarInfoMore} id='sidebar-contacts'>
        <div className={styles.separator}></div>
        <ul className={styles.contactsList}>
          {Contacts.map((item) => (
            <li key={item.id} className={styles.contactItem}>
              <div className='icon-box'>
                <Icon name={item.icon} />
              </div>
              <div className={styles.contactInfo}>
                <p className={styles.contactTitle}>{item.title}</p>
                {item.link ? (
                  <a href={item.link} className={styles.contactLink}>
                    {item.linkText}
                  </a>
                ) : (
                  <p className={styles.contactText}>{item.linkText}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.separator}></div>
        <ul className={styles.socialList}>
          {SocialData.map((item) => (
            <li key={item.id} className={styles.socialItem}>
              <a href={item.link} target='_blank' rel='noopener noreferrer' className={styles.socialLink} aria-label={item.alt}>
                <Icon name={item.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
Sidebar.propTypes = {
  isAvailable: PropTypes.oneOf(Object.keys(AVAILABILITY)),
};

export default Sidebar;
