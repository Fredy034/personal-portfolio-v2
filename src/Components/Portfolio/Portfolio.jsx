import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { translateProjects } from '../../helpers/translate';
import ArticleTitle from '../ArticleTitle';
import ContactLinks from '../ContactLinks';
import FilterGroup from '../FilterGroup';
import { usePageContext } from '../usePageContext';
import './Portfolio.css';
import ProjectArchive from './ProjectArchive';
import ProjectLinks from './ProjectLinks';
import { ArchiveData, ProjectsData } from './portfolioData';

const Portfolio = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();
  const [type, setType] = useState('all');

  const types = [
    { id: 'all', label: t('portfolio-filter-1') },
    { id: 'web', label: t('portfolio-filter-2') },
    { id: 'mobile', label: t('portfolio-filter-3') },
    { id: 'desktop', label: t('portfolio-filter-4') },
  ];

  const Projects = translateProjects(ProjectsData, i18n.language);
  const Archive = translateProjects(ArchiveData, i18n.language);
  const visibleProjects = Projects.filter((project) => type === 'all' || project.type === type);

  return (
    <article className={`portfolio${activePage === 'portfolio' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('portfolio-title')}</ArticleTitle>
      </header>
      <section className='projects' aria-label={t('portfolio-title')}>
        <FilterGroup label={t('portfolio-filter-label')} options={types} value={type} onChange={setType} />
        <ul className='project-list'>
          {visibleProjects.map((project) => (
            <li key={project.id} className='project-item'>
              <img
                className='project-img'
                src={project.image}
                alt=''
                width='800'
                height='450'
                loading='lazy'
              />
              <h3 className='project-title'>{project.title}</h3>
              <p className='project-meta'>
                {project.made} · {project.date}
              </p>
              <p className='project-description'>{project.description}</p>
              {project.role && (
                <p className='project-description'>
                  <strong>{t('portfolio-role')}:</strong> {project.role}
                </p>
              )}
              <ul className='project-tags'>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <ProjectLinks project={project} />
            </li>
          ))}
        </ul>
        <ProjectArchive projects={Archive} />
      </section>
      <section className='call-to-action'>
        <div>
          <h3 className='h3'>{t('portfolio-call-title')}</h3>
          <p className='call-text'>{t('portfolio-call-text')}</p>
        </div>
        <ContactLinks />
      </section>
    </article>
  );
};

export default Portfolio;
