import { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';

interface User {
	email: string;
	name: string | '';
}

export const Settings = () => {
	const user: User | undefined = useLoaderData();
	const [nameUser, setNameUser] = useState(user?.name);
	const navigate = useNavigate();

	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = event.target.value;

		setNameUser(value);
	};

	const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		localStorage.setItem('isAuthenticated', JSON.stringify({ ...user, name: nameUser }));
		navigate('/dashboard/profile');
	};

	return (
		<>
			<h1>Изменить имя</h1>
			<form onSubmit={handleFormSubmit}>
				<label htmlFor='name'>Имя</label>
				<input
					type='text'
					value={nameUser}
					name='name'
					placeholder='Введите Имя'
					onChange={handleInputChange}
				/>

				<button type='submit'>Изменить</button>
			</form>
		</>
	);
};
