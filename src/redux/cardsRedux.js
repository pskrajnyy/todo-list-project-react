import shortid from 'shortid';

// export const getCardsForColumn = ({cards, searchString}, columnId) => cards.filter(card => (card.columnId === columnId) && (new RegExp(searchString, 'i').test(card.title))).sort((a, b) => a.index - b.index);
export const getCardsForColumn = ({cards}, columnId) => cards.filter(card => card.columnId == columnId);
export const getSearchCards = ({cards} , searchString) => cards.filter(card => new RegExp(searchString, 'i').test(card.title)).map(card => ({ ...card}));
const reducerName = 'cards';
const createActionName = name => `app/${reducerName}/${name}`;

export const ADD_CARD = createActionName('ADD_CARD');
export const MOVE_CARD = createActionName('MOVE_CARD');
export const REMOVE_CARD = createActionName('REMOVE_CARD');

export const createActionAddCard = payload => ({payload: {...payload, id: shortid.generate()}, type: ADD_CARD});
export const createActon_moveCard = payload => ({payload, type: MOVE_CARD});
export const createActionRemoveCard = payload => ({payload: {...payload}, type: REMOVE_CARD});

export default function reducer(state = [], action = []) {
  switch (action.type) {
    case ADD_CARD: {
      let cardsInColumn = state.filter(card => (card.columnId === action.payload.columnId));
      action.payload.index = 0;
      if(cardsInColumn.length > 0) {
        let newCardIndex = state.filter(card => (card.columnId === action.payload.columnId)).sort((a, b) => b.index - a.index)[0].index + 1;
        action.payload.index = newCardIndex;
      }

      return [...state, action.payload];
    }
    case MOVE_CARD: {
      const {id, src, dest} = action.payload;
      const targetCard = state.filter(card => card.id === id)[0];
      const targetColumnCards = state.filter(card => card.columnId === dest.columnId).sort((a, b) => a.index - b.index);

      if(dest.columnId === src.columnId) {
        targetColumnCards.splice(src.index, 1);
        targetColumnCards.splice(dest.index, 0, targetCard);

        return state.map(card => {
          const targetColumnIndex = targetColumnCards.indexOf(card);

          if(targetColumnIndex > -1 && card.index !== targetColumnIndex){
            return {...card, index: targetColumnIndex};
          } else {
            return card;
          }
        });
      } else {
        const sourceColumnCards = state.filter(card => card.columnId === src.columnId).sort((a, b) => a.index + b.index);
        sourceColumnCards.splice(src.index, 1);
        targetColumnCards.splice(dest.index, 0, targetCard);

        return state.map(card => {
          const targetColumnIndex = targetColumnCards.indexOf(card);

          if(card === targetCard){
            return {...card, index: targetColumnIndex, columnId: dest.columnId};
          } else if(targetColumnIndex > -1 && card.index !== targetColumnIndex){
            return {...card, index: targetColumnIndex};
          } else {
            const sourceColumnIndex = sourceColumnCards.indexOf(card);

            if(sourceColumnIndex > -1 && card.index !== sourceColumnIndex){
              return {...card, index: sourceColumnIndex};
            } else {
              return card;
            }
          }
        });
      }
    }

    case REMOVE_CARD: {
      let cardToRemove = state.indexOf(state.filter(card => card.id === action.payload.id)[0]);
      let newCards = state.splice(cardToRemove, 1);
      action.payload.cards = newCards;

      return [...state, newCards];
    }

    default:
      return state;
  }
}