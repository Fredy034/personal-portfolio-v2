import { useTranslation } from 'react-i18next';
import { translateSkills } from '../../helpers/translate';
import ArticleTitle from '../ArticleTitle';
import { usePageContext } from '../usePageContext';
import { useTheme } from '../useTheme';
import './Skills.css';
import { OtherTechnologiesData, SkillsData } from './skillsData';

const Skills = () => {
  const { t, i18n } = useTranslation();
  const { activePage } = usePageContext();
  const { theme } = useTheme();

  const Skills = translateSkills(SkillsData, i18n.language);
  const getLogo = (item) => (theme === 'dark' ? item.logoDark : item.logoLight);

  return (
    <article className={`skills${activePage === 'skills' ? ' active' : ''}`}>
      <header>
        <ArticleTitle>{t('skills-title')}</ArticleTitle>
      </header>
      <p className='skills-text'>{t('skills-text-1')}</p>
      <ul className='skills-list'>
        {Skills.map((skill) => (
          <li key={skill.id} className='skills-item'>
            <img src={getLogo(skill)} alt='' width='44' height='44' loading='lazy' />
            <div>
              <h3 className='h4 skills-item-title'>{skill.title}</h3>
              <p className='skills-item-text'>{skill.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <section>
        <h3 className='h3 technologies-title'>{t('skills-subtitle-1')}</h3>
        <ul className='technologies-list'>
          {OtherTechnologiesData.map((tech) => (
            <li key={tech.id} className='technologies-item'>
              <img src={getLogo(tech)} alt='' width='22' height='22' loading='lazy' />
              {tech.title}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default Skills;
