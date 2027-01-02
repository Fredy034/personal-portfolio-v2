import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ArticleTitle from '../ArticleTitle';
import FilterGroup from '../FilterGroup';
import Icon from '../Icon';
import { usePageContext } from '../usePageContext';
import styles from './Resources.module.css';
import { resourceCategories, resourcesData } from './resourcesData';

const CATEGORY_ICONS = { frontend: 'code', design: 'palette', data: 'database', tools: 'wrench' };

const normalize = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const Resources = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const language = i18n.language === 'es' ? 'es' : 'en';
  const terms = normalize(query).trim().split(/\s+/);
  const visibleResources = resourcesData.filter((resource) => {
    const searchable = normalize([
      resource.name,
      ...resource.tags,
      resource.description[language],
      t('resources-' + resource.category),
    ].join(' '));

    return (category === 'all' || resource.category === category) && terms.every((term) => searchable.includes(term));
  });

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    document.getElementById('resource-search').focus();
  };

  return (
    <article className={`panel${activePage === 'resources' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('resources-title')}</ArticleTitle>
      </header>
      <p className={styles.resourceText}>{t('resources-text-1')}</p>
      <div className={styles.resourceControls}>
        <div className='form-field'>
          <label htmlFor='resource-search'>{t('resources-search')}</label>
          <input
            id='resource-search'
            type='search'
            className='form-input'
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <FilterGroup
          label={t('resources-filter-label')}
          options={['all', ...resourceCategories].map((id) => ({ id, label: t('resources-' + id) }))}
          value={category}
          onChange={setCategory}
        />
      </div>
      <p className='visually-hidden' role='status'>
        {t('resources-results', { total: visibleResources.length })}
      </p>
      {visibleResources.length === 0 && (
        <div className={styles.resourceEmpty}>
          <p>{t('resources-empty')}</p>
          <button type='button' className='button' onClick={clearFilters}>
            {t('resources-reset')}
          </button>
        </div>
      )}
      {resourceCategories.map((id) => {
        const resources = visibleResources.filter((resource) => resource.category === id);
        if (resources.length === 0) return null;

        return (
          <section key={id} className={styles.resourceSection}>
            <div className='title-wrapper'>
              <div className='icon-box'>
                <Icon name={CATEGORY_ICONS[id]} />
              </div>
              <h3 className='h3'>{t('resources-' + id)}</h3>
            </div>
            <ul className={styles.resourceGrid}>
              {resources.map((resource) => (
                <li key={resource.url} className={`card ${styles.resourceCard}`}>
                  <h4 className='h4'>
                    <a href={resource.url} target='_blank' rel='noopener noreferrer'>
                      {resource.name}
                      <Icon name='external' />
                    </a>
                  </h4>
                  <p className='card-text'>{resource.description[language]}</p>
                  <ul className='tags'>
                    {resource.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </article>
  );
};

export default Resources;
