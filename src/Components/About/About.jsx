import { useTranslation } from 'react-i18next';
import { translateWork } from '../../helpers/translate';
import ArticleTitle from '../ArticleTitle';
import ContactLinks from '../ContactLinks';
import Icon from '../Icon';
import PageLink from '../PageLink';
import ResumeLink from '../ResumeLink';
import { usePageContext } from '../usePageContext';
import './About.css';
import { WorkData } from './aboutData';

const About = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();

  const Work = translateWork(WorkData, i18n.language);

  return (
    <article className={`about${activePage === 'about' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('about-title')}</ArticleTitle>
      </header>
      <section className='about-text'>
        <p>{t('about-text-1')}</p>
        <p>{t('about-text-2')}</p>
        <div className='about-actions'>
          <ContactLinks />
          <ResumeLink />
        </div>
      </section>
      <section className='service'>
        <h3 className='h3 service-title'>{t('about-subtitle-1')}</h3>
        <ul className='service-list'>
          {Work.map((item) => (
            <li key={item.id} className='service-item'>
              <div className='icon-box'>
                <Icon name={item.icon} />
              </div>
              <div className='service-content-box'>
                <h4 className='h4 service-item-title'>{item.title}</h4>
                <p className='service-item-text'>{item.text}</p>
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
