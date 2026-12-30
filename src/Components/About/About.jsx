import { useTranslation } from 'react-i18next';
import { translateService } from '../../helpers/translate';
import { usePageContext } from '../usePageContext';
import ContactLinks from '../ContactLinks';
import './About.css';
import { ServicesData } from './aboutData';

const About = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();

  const Services = translateService(ServicesData, i18n.language);

  return (
    <article className={`about${activePage === 'about' ? ' active' : ''}`}>
      <header>
        <h2 className='h2 article-title'>{t('about-title')}</h2>
      </header>
      <section className='about-text'>
        <p>{t('about-text-1')}</p>
        <p>{t('about-text-2')}</p>
        <ContactLinks />
      </section>
      {/* -service */}
      <section className='service'>
        <h3 className='h3 service-title'>{t('about-subtitle-1')}</h3>
        <ul className='service-list'>
          {Services.map((service) => (
            <li key={service.id} className='service-item'>
              <div className='service-icon-box'>
                <img src={service.image} alt={service.alt} width={40} height={'auto'} loading='lazy' />
              </div>
              <div className='service-content-box'>
                <h4 className='h4 service-item-title'>{service.title}</h4>
                <p className='service-item-text'>{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default About;
