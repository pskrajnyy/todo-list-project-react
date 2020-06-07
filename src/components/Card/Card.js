import React from 'react';
import styles from './Card.scss';
import PropTypes from 'prop-types';
import {Draggable} from 'react-beautiful-dnd';
import Destroyer from '../Destroyer/Destroyer';

class Card extends React.Component {

    static propTypes = {
      title: PropTypes.string.isRequired,
      id: PropTypes.string,
      index: PropTypes.number,
      removeCard: PropTypes.func,
    }

    render() {
      const {title, id, index, removeCard} = this.props;
      return (
        <Draggable draggableId={id} index={index}>
          {provided => (
            <article
              className={styles.component}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              ref={provided.innerRef}
            >
              <div className={styles.cardWithButton}>
                {title}
                <Destroyer action={() => removeCard()} />
              </div>
            </article>
          )}
        </Draggable>
      );
    }
}

export default Card;