// src/context/FavoritesContext.jsx
import { createContext, useContext, useReducer } from 'react';

const FavoritesContext = createContext();

const initialState = {
  favoriteItems: [],
};

function favoritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_FAVORITES':
      return {
        ...state,
        favoriteItems: [...state.favoriteItems, action.payload],
      };
    case 'REMOVE_FROM_FAVORITES':
      return {
        ...state,
        favoriteItems: state.favoriteItems.filter(
          item => item.id !== action.payload
        ),
      };
    case 'CLEAR_FAVORITES':
      return {
        ...state,
        favoriteItems: [],
      };
    default:
      return state;
  }
}

export const FavoritesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(favoritesReducer, initialState);

  return (
    <FavoritesContext.Provider value={{ ...state, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
