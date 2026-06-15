import { useDispatch } from 'react-redux'; //если мы просто импортируем store и вызовем store.dispatch , точнее useStore для экспорта то не будет выполняться рендер
import { RESET_AGE, increaseAge, changeUserAsync } from '../../actions';

export const ControlPanel = () => {
	const dispatch = useDispatch();

	const onAgeIncrease = () => {
		dispatch(increaseAge(3));
	};
	const onAgeReset = () => {
		dispatch(RESET_AGE);
	};

	const onUserChange = () => {
		dispatch(changeUserAsync); //changeUser() если actionCreator , а сейчас это просто action
		//action это либо объект, если функция синхронная ил функция если action асинхронный. actionCreator- функция для подготовки любого действия
	};
	//после вызова dispatch вызывается thunk , он проверяет с чем вызывается dispatch, с объектом или с функцией
	//если это функция он вызывает её и кладёт в её аргументы dispatch() и getState()//для получения текущего состояния, а после вызываем внутри функции опять dispatch и он уже отправляет в reducer объект, для того что бы данные в state изменились нам нужен синхронный action

	return (
		<div>
			<button onClick={onAgeIncrease}>Увеличить возраст</button>
			<button onClick={onAgeReset}>Сбросить возраст</button>
			<button onClick={onUserChange}>Сменить пользователя</button>
		</div>
	);
};
