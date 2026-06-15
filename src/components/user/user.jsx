import { useSelector } from 'react-redux';
import { selectAge, selectName } from '../../selectors';

export const User = () => {
	const name = useSelector(selectName); //state.user.name; - берём его из selectName по средствам  функции
	// useSelector - нужен для того , что бы не обращаться к всему state , не так как мы ранее делали getState
	const age = useSelector(selectAge);

	// useSelector считываем данные со store, не вызывая весь state через getState
	return (
		<div>
			<div>Пользователь</div>
			<div>Имя: {name}</div>
			<div>Возраст: {age}</div>
		</div>
	);
};
