import { useTranslation } from 'react-i18next';
import './ContactLinks.css';
import Icon from './Icon';

const RESUME_URL = 'https://fredy034.neocities.org/curriculum/index.html';

const ResumeLink = () => {
  const { t } = useTranslation();

  return (
    <a href={RESUME_URL} target='_blank' rel='noopener noreferrer' className='button resume-link'>
      <Icon name='file' />
      {t('curriculum-subtitle-4')}
    </a>
  );
};

export default ResumeLink;
