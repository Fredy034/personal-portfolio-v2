import { useTranslation } from 'react-i18next';
import ArticleTitle from '../ArticleTitle';
import { EMAIL } from '../Contact/email';
import { usePageContext } from '../usePageContext';
import './Privacy.css';
import { PRIVACY_DATE, privacySections } from './privacyData';

const Privacy = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();
  const language = i18n.language === 'es' ? 'es' : 'en';

  return (
    <article className={`privacy${activePage === 'privacy' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('privacy-title')}</ArticleTitle>
      </header>
      <p className='privacy-text'>{PRIVACY_DATE[language]}</p>
      {privacySections[language].map((section) => (
        <section key={section.title} className='privacy-section'>
          <h3 className='h3'>{section.title}</h3>
          <p className='privacy-text'>{section.text}</p>
        </section>
      ))}
      <p className='privacy-text privacy-section'>
        {t('privacy-contact')} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </article>
  );
};

export default Privacy;
