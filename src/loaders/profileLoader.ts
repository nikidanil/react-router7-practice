export const profileLoader = () => {
	const storedUser = localStorage.getItem('isAuthenticated');
	const initialUser = storedUser ? JSON.parse(storedUser) : { email: '', name: '' };

	return initialUser;
};
