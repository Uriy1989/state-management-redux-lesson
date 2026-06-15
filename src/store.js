import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
//import { reducer } from './reducer';

import { userReducer, productsReducer } from './reducers';

//action проходит по всем reducer ам
//combineReducers для комбинирования reducer ов
const reducer = combineReducers({
	userState: userReducer,
	productsState: productsReducer,
});
//значения reducer, а ключами полей имена подстейтов

export const store = createStore(reducer, applyMiddleware(thunk));
//applyMiddleware;

//3 аргумент enhancer , расширитель - applyMiddleware(thunk) применить посредника мидэлвэйр
