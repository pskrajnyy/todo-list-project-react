import React from 'react';
import styles from './SearchResults.scss';
import PropTypes from 'prop-types';
import Card from '../Card/CardContainer';
import {searchResults} from '../../data/dataStore';

class SearchResults extends React.Component {
  static propTypes = {
    cards: PropTypes.array,
  };

  getCards(cards) {
    return (
      cards.map(cardData => (<Card key={cardData.id} {...cardData} />),)
    );
  }


  render() {
    const {cards} = this.props;
    if(cards.length > 0) {
      return (
        <section className={styles.component}>
          <div>
            {this.getCards(cards)}
          </div>
        </section>
      );
    } else {
      return (
        <section className={styles.component}>
          <div className={styles.notFound}>
            {searchResults.notFoundDescription}
          </div>
        </section>
      );
    }

  }
}

export default SearchResults;