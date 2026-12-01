import { useTranslation } from 'react-i18next';

const ContactLinks = () => {
  const { t } = useTranslation();
  const subject = encodeURIComponent(t('portfolio-call-subject'));

  return (
    <div className='call-social-container'>
      <a href='https://www.linkedin.com/in/fredy-quintero' className='button-social'>
        LinkedIn
      </a>
      <a href={`mailto:fredy034@hotmail.com?subject=${subject}`} className='button-social'>
        {t('contact-email-link')}
      </a>
    </div>
  );
};

export default ContactLinks;
