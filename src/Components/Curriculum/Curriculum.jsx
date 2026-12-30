import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { translateCourses, translateEducation, translateExperience } from '../../helpers/translate';
import ArticleTitle from '../ArticleTitle';
import Icon from '../Icon';
import ResumeLink from '../ResumeLink';
import { usePageContext } from '../usePageContext';
import './Curriculum.css';
import { CoursesData, EducationData, ExperienceData } from './curriculumData';

const Curriculum = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();
  const [showAllCourses, setShowAllCourses] = useState(false);

  const Education = translateEducation(EducationData, i18n.language);
  const Experience = translateExperience(ExperienceData, i18n.language);
  const Courses = translateCourses(CoursesData, i18n.language);
  const visibleCourses = showAllCourses ? Courses : Courses.filter((course) => course.featured);

  return (
    <article className={`resume${activePage === 'curriculum' ? ' active' : ''}`}>
      <header className='resume-header'>
        <ArticleTitle>{t('curriculum-title')}</ArticleTitle>
        <ResumeLink />
      </header>
      <section className='timeline'>
        <div className='title-wrapper'>
          <div className='icon-box'>
            <Icon name='briefcase' />
          </div>
          <h3 className='h3'>{t('curriculum-subtitle-2')}</h3>
        </div>

        <ol className='timeline-list'>
          {Experience.slice()
            .reverse()
            .map((experience) => (
              <li key={experience.id} className='timeline-item'>
                <div className='timeline-title'>
                  <h4 className='h4 timeline-item-title'>{experience.title}</h4>
                  <span className='dot'></span>
                  {experience.link ? (
                    <a
                      href={experience.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='timeline-item-link'
                    >
                      <span className='timeline-item-subtitle'>{experience.company}</span>
                    </a>
                  ) : (
                    <span className='timeline-item-subtitle'>{experience.company}</span>
                  )}
                </div>
                <div className='timeline-year'>
                  <Icon name='calendar' />
                  <span>{experience.date}</span>
                </div>
                {experience.place && (
                  <div className='timeline-place'>
                    <span>
                      {experience.place} - {experience.modality}
                    </span>
                  </div>
                )}
                <ul className='timeline-text timeline-text-list'>
                  {experience.description.split('\n').map((line) => (
                    <li key={line}>{line.trim()}</li>
                  ))}
                </ul>
                {experience.skills && experience.skills.length > 0 && (
                  <p className='skills-list-experience'>
                    <strong>{t('curriculum-skills')}:</strong> {experience.skills.join(', ')}
                  </p>
                )}
              </li>
            ))}
        </ol>
      </section>

      <section className='timeline'>
        <div className='title-wrapper'>
          <div className='icon-box'>
            <Icon name='book' />
          </div>
          <h3 className='h3'>{t('curriculum-subtitle-1')}</h3>
        </div>

        <ol className='timeline-list'>
          {Education.map((education) => (
            <li key={education.id} className='timeline-item'>
              <div className='timeline-title'>
                <h4 className='h4 timeline-item-title'>{education.title}</h4>
                <span className='dot'></span>
                {education.link ? (
                  <a
                    href={education.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='timeline-item-link'
                  >
                    <span className='timeline-item-subtitle'>{education.school}</span>
                  </a>
                ) : (
                  <span className='timeline-item-subtitle'>{education.school}</span>
                )}
              </div>
              <div className='timeline-year'>
                <Icon name='calendar' />
                <span>{education.date}</span>
              </div>
              <p className='timeline-text'>{education.description}</p>
              {education.professionalCard && (
                <>
                  <p className='timeline-text professional-card'>{t('curriculum-professional-card')}: </p>
                  <a
                    href={education.professionalCard}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='professional-card-link'
                  >
                    011246-0790641 ANT
                  </a>
                </>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className='timeline'>
        <div className='title-wrapper'>
          <div className='icon-box'>
            <Icon name='laptop' />
          </div>
          <h3 className='h3'>{t('curriculum-subtitle-3')}</h3>
        </div>

        <ul className='course-list' id='certification-courses'>
          {visibleCourses.map((course) => (
            <li key={course.url}>
              <a href={course.url} target='_blank' rel='noopener noreferrer' className='course-item'>
                <img src={course.image} alt='' width='76' height='32' />
                <span className='course-title'>{course.title}</span>
                <span className='course-date'>
                  {course.provider} · {course.date}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {Courses.length > visibleCourses.length || showAllCourses ? (
          <button
            type='button'
            className='button courses-toggle-btn'
            aria-expanded={showAllCourses}
            aria-controls='certification-courses'
            onClick={() => setShowAllCourses((prev) => !prev)}
          >
            {showAllCourses ? t('curriculum-show-less') : t('curriculum-show-more', { total: Courses.length })}
          </button>
        ) : null}
      </section>
    </article>
  );
};

export default Curriculum;
