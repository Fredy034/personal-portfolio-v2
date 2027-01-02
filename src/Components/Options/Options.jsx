import { useTranslation } from 'react-i18next';
import { savePreference } from '../../helpers/storage';
import FilterGroup from '../FilterGroup';
import Icon from '../Icon';
import { useTheme } from '../useTheme';
import styles from './Options.module.css';

// Each language is written in its own language, so its speakers recognise it.
const LANGUAGES = [
  { id: 'en', label: 'English', lang: 'en', saved: 'english' },
  { id: 'es', label: 'Español', lang: 'es', saved: 'spanish' },
];

const Options = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const changeLanguage = (id) => {
    savePreference('lang', LANGUAGES.find((language) => language.id === id).saved);
    i18n.changeLanguage(id);
  };

  return (
    <section className={`panel ${styles.options}`} aria-label={t('options-label')}>
      <button
        type='button'
        className={`icon-box ${styles.themeSwitch}`}
        aria-label={t(theme === 'dark' ? 'options-theme-light' : 'options-theme-dark')}
        onClick={toggleTheme}
      >
        <Icon name={theme === 'dark' ? 'moon' : 'sun'} />
      </button>
      <FilterGroup
        label={t('options-language')}
        options={LANGUAGES}
        value={i18n.language}
        onChange={changeLanguage}
      />
    </section>
  );
};

export default Options;
