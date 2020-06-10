import React from 'react';
import styles from './SearchResults.scss';
import PropTypes from 'prop-types';
import Card from '../Card/CardContainer.js';

const SearchResults = ({cards}) => (
  <section className={styles.component}>
    <div>
      {cards.map(({id, ...cardProps}) => (
        <Card key={id} {...cardProps} />
      ))}
    </div>
  </section>
);

SearchResults.propTypes = {
  cards: PropTypes.array,
};

export default SearchResults;