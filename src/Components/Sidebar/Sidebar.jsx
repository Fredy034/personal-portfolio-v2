import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { translateContacts } from '../../helpers/translate';
import Icon from '../Icon';
import './Sidebar.css';
import { ContactData, SocialData } from './sidebarData';

const AVAILABILITY = {
  free: { className: '', label: 'sidebar-availability-1' },
  busy: { className: 'offline', label: 'sidebar-availability-2' },
  limited: { className: 'limited', label: 'sidebar-availability-3' },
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
    <aside className={`sidebar${isActive ? ' active' : ''}`} aria-label={t('sidebar-label')}>
      <div className='sidebar-info'>
        <figure className='avatar-box'>
          <img className='hover-hidden' src='/images/avatar/my-avatar.webp' alt='' width='150' height='150' />
          <img className='hover-flex' src='/images/avatar/my-avatar-blink.webp' alt='' width='150' height='150' />
        </figure>
        <div className='info-content'>
          <h1 className='name'>Fredy Quintero</h1>
          <p className='title'>{t('sidebar-title')}</p>
          <div className='availability-container'>
            <span className={`availability-status ${availability.className}`}></span>
            <span className='availability-title'>{t(availability.label)}</span>
          </div>
        </div>
        <button
          type='button'
          className='info_more-btn'
          aria-expanded={isActive}
          aria-controls='sidebar-contacts'
          onClick={() => setIsActive(!isActive)}
        >
          <span>{t(isActive ? 'sidebar-option-1' : 'sidebar-option-2')}</span>
          <Icon name={isActive ? 'chevronUp' : 'chevronDown'} />
        </button>
      </div>
      <div className='sidebar-info_more' id='sidebar-contacts'>
        <div className='separator'></div>
        <ul className='contacts-list'>
          {Contacts.map((item) => (
            <li key={item.id} className='contact-item'>
              <div className='icon-box'>
                <Icon name={item.icon} />
              </div>
              <div className='contact-info'>
                <p className='contact-title'>{item.title}</p>
                {item.link ? (
                  <a href={item.link} className='contact-link'>
                    {item.linkText}
                  </a>
                ) : (
                  <p className='contact-text'>{item.linkText}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className='separator'></div>
        <ul className='social-list'>
          {SocialData.map((item) => (
            <li key={item.id} className='social-item'>
              <a href={item.link} target='_blank' rel='noopener noreferrer' className='social-link' aria-label={item.alt}>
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
