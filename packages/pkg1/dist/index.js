//#region src/index.ts
function func1(config) {
	return (props) => {
		return String(props) + String(config);
	};
}

//#endregion
export { func1 };