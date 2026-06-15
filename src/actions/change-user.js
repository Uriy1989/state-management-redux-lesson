const fetchUserDataMock = () => {
	//fetchUserDataMock = () id
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve({
				name: 'Пётр',
				age: 20,
			});
		}, 1500);
	});
};
//fetchUserDataMock разместил тут но так делать неправильно
//npm i redux-thunk  // для асинхронного кода в redux
//id changeUser = (id) и  fetchUserDataMock(id) если надо

//если не передаём данные в changeUser то можно без actionCreator   () => без обёртки
//если стереть обёртку   () => , то-есть первую стрелочную функцию у changeUser

export const changeUserAsync = (dispatch) =>
	fetchUserDataMock().then((userDataFromServer) =>
		dispatch({
			type: 'CHANGE_USER',
			payload: userDataFromServer,
		}),
	);

//без actionCreator
// export const changeUserAsync = (dispatch) =>
// 	fetchUserDataMock().then((userDataFromServer) =>
// 		dispatch({
// 			type: 'CHANGE_USER',
// 			payload: userDataFromServer,
// 		}),
// 	);

//changeUserAction - в зависимости от правил на проекте
