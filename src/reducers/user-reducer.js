export const initialUserState = {
	name: 'Юрий',
	age: 37,
	email: 'trampampam@yandex.ru',
	phone: '+7565465464433',
};

export const userReducer = (state = initialUserState, action) => {
	switch (action.type) {
		case 'INCREASE_AGE': {
			return {
				...state,
				age: state.age + action.payload,
			};
		}
		case 'RESET_AGE': {
			return {
				...state,
				age: initialUserState.age,
			};
		}

		case 'CHANGE_USER': {
			return {
				...state,
				...action.payload,
			};
		}

		default:
			return state;
	}
};
