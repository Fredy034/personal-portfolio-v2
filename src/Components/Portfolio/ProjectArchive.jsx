import PropTypes from 'prop-types';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon';
import ProjectLinks from './ProjectLinks';

const ProjectArchive = ({ projects }) => {
  const { t } = useTranslation();
  const dialogRef = useRef(null);

  // Only the dialog itself, not its content, is the target when the backdrop is clicked.
  const handleDialogClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <>
      <button type='button' className='button archive-btn' onClick={() => dialogRef.current.showModal()}>
        {t('portfolio-subtitle-1')}
        <Icon name='arrow' />
      </button>
      <dialog ref={dialogRef} className='archive-modal' aria-labelledby='archive-title' onClick={handleDialogClick}>
        <div className='archive-content'>
          <header className='archive-header'>
            <h2 id='archive-title' className='h2'>
              {t('portfolio-modal-title')}
            </h2>
            <button
              type='button'
              className='modal-close-btn'
              aria-label={t('portfolio-modal-close')}
              onClick={() => dialogRef.current.close()}
            >
              <Icon name='close' />
            </button>
          </header>
          <table className='archive-table'>
            <thead>
              <tr>
                <th scope='col'>{t('portfolio-modal-table-1')}</th>
                <th scope='col'>{t('portfolio-modal-table-2')}</th>
                <th scope='col' className='archive-wide'>
                  {t('portfolio-modal-table-3')}
                </th>
                <th scope='col' className='archive-wide'>
                  {t('portfolio-modal-table-4')}
                </th>
                <th scope='col'>{t('portfolio-modal-table-5')}</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.title}>
                  <td>{project.date}</td>
                  <th scope='row'>{project.title}</th>
                  <td className='archive-wide'>{project.made}</td>
                  <td className='archive-wide'>{project.tags.join(', ')}</td>
                  <td>
                    <ProjectLinks project={project} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </dialog>
    </>
  );
};

ProjectArchive.propTypes = {
  projects: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default ProjectArchive;
