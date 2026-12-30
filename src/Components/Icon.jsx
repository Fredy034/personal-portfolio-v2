import PropTypes from 'prop-types';
import { iconPaths } from './iconPaths';

// Decorative: the control that holds the icon must have its own text or label.
const Icon = ({ name }) => {
  const { width, height, path } = iconPaths[name];

  return (
    <svg className='icon' viewBox={`0 0 ${width} ${height}`} aria-hidden='true' focusable='false'>
      <path fill='currentColor' d={path} />
    </svg>
  );
};

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(iconPaths)).isRequired,
};

export default Icon;
