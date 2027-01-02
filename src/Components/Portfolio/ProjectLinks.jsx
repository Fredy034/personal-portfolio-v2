import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon';
import styles from './Portfolio.module.css';

const ProjectLinks = ({ project }) => {
  const { t } = useTranslation();
  const links = [
    { url: project.demo, icon: 'external', label: t(project.demoLabel ?? 'portfolio-link-demo') },
    { url: project.github, icon: 'github', label: t('portfolio-link-code') },
    { url: project.figma, icon: 'figma', label: t('portfolio-link-figma') },
  ].filter((link) => link.url);

  return (
    <ul className={styles.projectLinks}>
      {links.map((link) => (
        <li key={link.icon}>
          <a
            href={link.url}
            target='_blank'
            rel='noopener noreferrer'
            className={styles.projectLink}
            aria-label={`${link.label}: ${project.title}`}
          >
            <Icon name={link.icon} />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

ProjectLinks.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    demo: PropTypes.string,
    demoLabel: PropTypes.string,
    github: PropTypes.string,
    figma: PropTypes.string,
  }).isRequired,
};

export default ProjectLinks;
