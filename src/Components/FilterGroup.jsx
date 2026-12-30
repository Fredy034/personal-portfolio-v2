import PropTypes from 'prop-types';
import './FilterGroup.css';

const FilterGroup = ({ label, options, value, onChange }) => (
  <div className='filter-group' role='group' aria-label={label}>
    {options.map((option) => (
      <button
        key={option.id}
        type='button'
        className='filter-option'
        lang={option.lang}
        aria-pressed={value === option.id}
        onClick={() => onChange(option.id)}
      >
        {option.label}
      </button>
    ))}
  </div>
);

FilterGroup.propTypes = {
  label: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      lang: PropTypes.string,
    }),
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default FilterGroup;
