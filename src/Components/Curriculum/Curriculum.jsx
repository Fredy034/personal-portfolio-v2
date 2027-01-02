import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { translateCourses, translateEducation, translateExperience } from '../../helpers/translate';
import ArticleTitle from '../ArticleTitle';
import Icon from '../Icon';
import ResumeLink from '../ResumeLink';
import { usePageContext } from '../usePageContext';
import styles from './Curriculum.module.css';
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
    <article className={`panel${activePage === 'curriculum' ? ' active' : ''}`}>
      <header className={styles.resumeHeader}>
        <ArticleTitle>{t('curriculum-title')}</ArticleTitle>
        <ResumeLink />
      </header>
      <section className={styles.timeline}>
        <div className='title-wrapper'>
          <div className='icon-box'>
            <Icon name='briefcase' />
          </div>
          <h3 className='h3'>{t('curriculum-subtitle-2')}</h3>
        </div>

        <ol className={styles.timelineList}>
          {Experience.slice()
            .reverse()
            .map((experience) => (
              <li key={experience.id} className={styles.timelineItem}>
                <div className={styles.timelineTitle}>
                  <h4 className={`h4 ${styles.timelineItemTitle}`}>{experience.title}</h4>
                  <span className={styles.dot}></span>
                  {experience.link ? (
                    <a
                      href={experience.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      className={styles.timelineItemLink}
                    >
                      <span className={styles.timelineItemSubtitle}>{experience.company}</span>
                    </a>
                  ) : (
                    <span className={styles.timelineItemSubtitle}>{experience.company}</span>
                  )}
                </div>
                <div className={styles.timelineYear}>
                  <Icon name='calendar' />
                  <span>{experience.date}</span>
                </div>
                {experience.place && (
                  <div className={styles.timelinePlace}>
                    <span>
                      {experience.place} - {experience.modality}
                    </span>
                  </div>
                )}
                <ul className={`${styles.timelineText} ${styles.timelineTextList}`}>
                  {experience.description.split('\n').map((line) => (
                    <li key={line}>{line.trim()}</li>
                  ))}
                </ul>
                {experience.skills && experience.skills.length > 0 && (
                  <p className={styles.skillsListExperience}>
                    <strong>{t('curriculum-skills')}:</strong> {experience.skills.join(', ')}
                  </p>
                )}
              </li>
            ))}
        </ol>
      </section>

      <section className={styles.timeline}>
        <div className='title-wrapper'>
          <div className='icon-box'>
            <Icon name='book' />
          </div>
          <h3 className='h3'>{t('curriculum-subtitle-1')}</h3>
        </div>

        <ol className={styles.timelineList}>
          {Education.map((education) => (
            <li key={education.id} className={styles.timelineItem}>
              <div className={styles.timelineTitle}>
                <h4 className={`h4 ${styles.timelineItemTitle}`}>{education.title}</h4>
                <span className={styles.dot}></span>
                {education.link ? (
                  <a
                    href={education.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={styles.timelineItemLink}
                  >
                    <span className={styles.timelineItemSubtitle}>{education.school}</span>
                  </a>
                ) : (
                  <span className={styles.timelineItemSubtitle}>{education.school}</span>
                )}
              </div>
              <div className={styles.timelineYear}>
                <Icon name='calendar' />
                <span>{education.date}</span>
              </div>
              <p className={styles.timelineText}>{education.description}</p>
              {education.professionalCard && (
                <p className={styles.timelineText}>
                  {t('curriculum-professional-card')}: {education.professionalCard}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.timeline}>
        <div className='title-wrapper'>
          <div className='icon-box'>
            <Icon name='laptop' />
          </div>
          <h3 className='h3'>{t('curriculum-subtitle-3')}</h3>
        </div>

        <ul id='certification-courses'>
          {visibleCourses.map((course) => (
            <li key={course.url}>
              <a href={course.url} target='_blank' rel='noopener noreferrer' className={styles.courseItem}>
                <img src={course.image} alt='' width='76' height='32' />
                <span className={styles.courseTitle}>{course.title}</span>
                <span className={styles.courseDate}>
                  {course.provider} · {course.date}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {Courses.length > visibleCourses.length || showAllCourses ? (
          <button
            type='button'
            className={`button ${styles.coursesToggleBtn}`}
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
