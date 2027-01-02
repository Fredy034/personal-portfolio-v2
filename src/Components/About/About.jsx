import { useTranslation } from 'react-i18next';
import { translateWork } from '../../helpers/translate';
import ArticleTitle from '../ArticleTitle';
import ContactLinks from '../ContactLinks';
import Icon from '../Icon';
import PageLink from '../PageLink';
import ResumeLink from '../ResumeLink';
import { usePageContext } from '../usePageContext';
import styles from './About.module.css';
import { WorkData } from './aboutData';

const About = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();

  const Work = translateWork(WorkData, i18n.language);

  return (
    <article className={`panel ${styles.about}${activePage === 'about' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('about-title')}</ArticleTitle>
      </header>
      <section className={styles.aboutText}>
        <p>{t('about-text-1')}</p>
        <p>{t('about-text-2')}</p>
        <div className={styles.aboutActions}>
          <ContactLinks />
          <ResumeLink />
        </div>
      </section>
      <section className={styles.service}>
        <h3 className={`h3 ${styles.serviceTitle}`}>{t('about-subtitle-1')}</h3>
        <ul className={styles.serviceList}>
          {Work.map((item) => (
            <li key={item.id} className={`card ${styles.serviceItem}`}>
              <div className='icon-box'>
                <Icon name={item.icon} />
              </div>
              <div>
                <h4 className={`h4 ${styles.serviceItemTitle}`}>{item.title}</h4>
                <p className='card-text'>{item.text}</p>
                <PageLink page={item.page} className='text-link'>
                  {item.link}
                  <Icon name='arrow' />
                </PageLink>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default About;
