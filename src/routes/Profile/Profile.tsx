import { useLoaderData } from 'react-router';

interface User {
	email: string;
	name: string | '';
}

export const Profile = () => {
	const user: User = useLoaderData();

	return (
		<div>
			<h1>Профиль</h1>
			<p>Email: {user?.email}</p>
			<p>Имя: {user?.name}</p>
		</div>
	);
};
