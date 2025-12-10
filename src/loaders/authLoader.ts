import { redirect } from 'react-router';

export const authLoader = () => {
	const storedUser = localStorage.getItem('isAuthenticated');
	const initialUser = storedUser ? JSON.parse(storedUser) : { email: '', name: '' };

	if (!storedUser) {
		return redirect('/login');
	}

	return initialUser;
};
