import { useTranslation } from 'react-i18next';
import './ContactLinks.css';
import Icon from './Icon';
import PageLink from './PageLink';

const ContactLinks = () => {
  const { t } = useTranslation();

  return (
    <div className='contact-links'>
      <PageLink page='contact' className='button button-primary'>
        <Icon name='email' />
        {t('contact-link')}
      </PageLink>
      <a
        href='https://www.linkedin.com/in/fredy-quintero'
        target='_blank'
        rel='noopener noreferrer'
        className='button'
      >
        <Icon name='linkedin' />
        LinkedIn
      </a>
    </div>
  );
};

export default ContactLinks;
