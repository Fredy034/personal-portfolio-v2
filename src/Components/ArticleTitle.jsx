import PropTypes from 'prop-types';

const ArticleTitle = ({ children }) => (
  <h2 className='h2 article-title' tabIndex={-1}>
    {children}
  </h2>
);

ArticleTitle.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ArticleTitle;
