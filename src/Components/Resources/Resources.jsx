import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ArticleTitle from '../ArticleTitle';
import '../ContactLinks.css';
import FilterGroup from '../FilterGroup';
import Icon from '../Icon';
import { usePageContext } from '../usePageContext';
import './Resources.css';
import { resourceCategories, resourcesData } from './resourcesData';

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
    <article className={`resources${activePage === 'resources' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('resources-title')}</ArticleTitle>
      </header>
      <p className='resource-text'>{t('resources-text-1')}</p>
      <div className='resource-controls'>
        <label htmlFor='resource-search'>{t('resources-search')}</label>
        <input id='resource-search' type='search' value={query} onChange={(event) => setQuery(event.target.value)} />
        <FilterGroup
          label={t('resources-filter-label')}
          options={['all', ...resourceCategories].map((id) => ({ id, label: t('resources-' + id) }))}
          value={category}
          onChange={setCategory}
        />
      </div>
      <div aria-live='polite'>
        {visibleResources.length === 0 ? (
          <div className='resource-empty'>
            <p>{t('resources-empty')}</p>
            <button type='button' className='button' onClick={clearFilters}>
              {t('resources-reset')}
            </button>
          </div>
        ) : (
          <ul className='resource-grid'>
            {visibleResources.map((resource) => (
              <li key={resource.url} className='resource-card'>
                <h3 className='h4'>
                  <a href={resource.url} target='_blank' rel='noopener noreferrer'>
                    {resource.name}
                    <Icon name='external' />
                  </a>
                </h3>
                <p>{resource.description[language]}</p>
                <ul className='resource-tags'>
                  {resource.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

export default Resources;
