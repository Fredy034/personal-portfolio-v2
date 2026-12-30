import { useTranslation } from 'react-i18next';
import { usePageContext } from '../usePageContext';
import './Contact.css';

const EMAIL = 'fredy034@hotmail.com';

const Contact = () => {
  const { t } = useTranslation();
  const { activePage } = usePageContext();

  // There is no server: this opens the visitor's email app with the message filled in.
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${t('contact-email-subject')} ${data.get('fullname')}`);
    // Email links need CRLF line breaks.
    const body = encodeURIComponent(data.get('message').replace(/\r?\n/g, '\r\n'));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <article className={`contact${activePage === 'contact' ? ' active' : ''}`}>
      <header>
        <h2 className='h2 article-title'>{t('contact-title')}</h2>
      </header>
      <section className='mapbox'>
        <figure>
          <iframe
            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31733.23369403913!2d-75.63475317336793!3d6.177022870681071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e46822e075e9cd5%3A0x6dd21cc8445c3d42!2sItag%C3%BCi%2C%20Antioquia!5e0!3m2!1ses-419!2sco!4v1718552637402!5m2!1ses-419!2sco'
            title={t('contact-map-title')}
            width='400'
            height='300'
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          ></iframe>
        </figure>
      </section>
      <section className='contact-form'>
        <h3 className='h3 form-title'>{t('contact-subtitle-1')}</h3>
        <form onSubmit={handleSubmit}>
          <div className='input-wrapper'>
            <input
              type='text'
              name='fullname'
              placeholder={t('contact-placeholder-1')}
              aria-label={t('contact-placeholder-1')}
              className='form-input'
              autoComplete='name'
              required
            />
          </div>
          <textarea
            name='message'
            className='form-input'
            placeholder={t('contact-placeholder-2')}
            aria-label={t('contact-placeholder-2')}
            required
          ></textarea>
          <button className='form-btn' type='submit'>
            <i className='fa-regular fa-paper-plane'></i>
            <span>{t('contact-button')}</span>
          </button>
          <p className='form-note'>
            {t('contact-note')} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </form>
      </section>
    </article>
  );
};

export default Contact;
