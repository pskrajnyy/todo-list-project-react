import React from 'react';
import styles from './Column.scss';
import PropTypes from 'prop-types';
import Icon from '../Icon/Icon';
import {settings} from '../../data/dataStore';
import Creator from '../Creator/Creator';
import Card from '../Card/CardContainer';
import {Droppable} from 'react-beautiful-dnd';

class Column extends React.Component {
    static propTypes = {
      title: PropTypes.node.isRequired,
      cards: PropTypes.array,
      icon: PropTypes.node,
      addCard: PropTypes.func,
      id: PropTypes.string,
    }

    static defaultProps = {
      icon: settings.defaultColumnIcon,
    }

    render() {
      const {title, icon, cards, addCard, id} = this.props;
      return (
        <section className={styles.component}>
          <h3 className={styles.title}>
            <span className={styles.icon}><Icon name={icon} /></span>
            {title}
          </h3>
          <div>
            <Droppable droppableId={id}>
              {provided => (
                <div
                  className={styles.cards}
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >
                  {cards.sort((a, b) => a.index - b.index).map(cardData => (
                    <Card key={cardData.id} {...cardData} />
                  ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
          <div>
            <Creator text={settings.cardCreatorText} action={title => addCard(title)} />
          </div>
        </section>
      );
    }
}

export default Column;
