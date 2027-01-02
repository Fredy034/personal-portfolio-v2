import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ArticleTitle from '../ArticleTitle';
import '../ContactLinks.css';
import Icon from '../Icon';
import PageLink from '../PageLink';
import { usePageContext } from '../usePageContext';
import './Contact.css';
import { EMAIL } from './email';

const Contact = () => {
  const { t } = useTranslation();
  const { activePage } = usePageContext();
  const [status, setStatus] = useState(null);

  // There is no server: this opens the visitor's email app with the message filled in.
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${t('contact-email-subject')} ${data.get('fullname')}`);
    // Email links need CRLF line breaks.
    const body = encodeURIComponent(data.get('message').replace(/\r?\n/g, '\r\n'));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    // The page cannot know whether an email app opened, so it says what to do next.
    setStatus('contact-status-opened');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('contact-status-copied');
    } catch {
      setStatus('contact-status-copy-failed');
    }
  };

  return (
    <article className={`contact${activePage === 'contact' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('contact-title')}</ArticleTitle>
      </header>
      <p className='contact-intro'>{t('contact-text')}</p>
      <form className='contact-form' onSubmit={handleSubmit}>
        <div className='form-field'>
          <label htmlFor='contact-name'>{t('contact-name')}</label>
          <input id='contact-name' type='text' name='fullname' className='form-input' autoComplete='name' required />
        </div>
        <div className='form-field'>
          <label htmlFor='contact-message'>{t('contact-message')}</label>
          <textarea id='contact-message' name='message' className='form-input' required></textarea>
        </div>
        <p className='form-note form-privacy'>
          {t('contact-privacy')} <PageLink page='privacy'>{t('privacy-title')}</PageLink>.
        </p>
        <div className='form-actions'>
          <button className='button button-primary' type='submit'>
            <Icon name='send' />
            {t('contact-button')}
          </button>
          <button className='button' type='button' onClick={copyEmail}>
            <Icon name='copy' />
            {t('contact-copy')}
          </button>
        </div>
        <p className='form-status' role='status'>
          {status && t(status, { email: EMAIL })}
        </p>
        <p className='form-note'>
          {t('contact-note')} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </form>
      <p className='form-note'>
        <a href='/licenses.txt'>{t('contact-licenses')}</a>
      </p>
    </article>
  );
};

export default Contact;
