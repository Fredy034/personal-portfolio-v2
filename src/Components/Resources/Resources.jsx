import { useState } from 'react';
import { useTranslation } from 'react-i18next';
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

  return (
    <article className={`resources${activePage === 'resources' ? ' active' : ''}`}>
      <header>
        <h2 className='h2 article-title'>{t('resources-title')}</h2>
      </header>
      <p className='about-text'>{t('resources-text-1')}</p>
      <div className='resource-controls'>
        <label htmlFor='resource-search'>{t('resources-search')}</label>
        <input id='resource-search' type='search' value={query} onChange={(event) => setQuery(event.target.value)} />
        <div className='resource-filters'>
          {['all', ...resourceCategories].map((filter) => (
            <button key={filter} type='button' aria-pressed={category === filter} onClick={() => setCategory(filter)}>
              {t('resources-' + filter)}
            </button>
          ))}
        </div>
      </div>
      <div aria-live='polite'>
        {visibleResources.length === 0 ? (
          <p className='about-text'>{t('resources-empty')}</p>
        ) : (
          <ul className='resource-grid'>
            {visibleResources.map((resource) => (
              <li key={resource.url} className='resource-card'>
                <h3 className='h4'>
                  <a href={resource.url} target='_blank' rel='noopener noreferrer'>
                    {resource.name}
                    <i className='fa-solid fa-arrow-up-right-from-square' aria-hidden='true'></i>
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
