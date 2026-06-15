export const initialState = {
	user: {
		name: 'Юрий',
		age: 37,
		email: 'trampampam@yandex.ru',
		phone: '+7565465464433',
	},
	products: [],
};

//подготавливаем несколько reducer то есть составляющих в store -> этот файл уже не используем

export const reducer = (state = initialState, action) => {
	switch (action.type) {
		case 'INCREASE_AGE': {
			return {
				...state,
				user: {
					...state.user,
					age: state.user.age + action.payload,
				},
			};
		}
		case 'RESET_AGE': {
			return {
				...state,
				user: {
					...state.user,
					age: initialState.user.age,
				},
			};
		}

		default:
			return state;
	}
};

/*{
				...state,
				user: {
					...state.user,
					age: state.user.age + action.payload,
				},
					после того как развернули state повторно в spread операторе не нужно его свойства разворачивать оно уже развёрнуто в user */
