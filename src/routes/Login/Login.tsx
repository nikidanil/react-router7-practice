import { useState } from 'react';
import { useNavigate } from 'react-router';

const initialSigninFormData = {
	email: '',
	password: '',
};

export const Login = () => {
	const [formData, setFormData] = useState(initialSigninFormData);
	const navigate = useNavigate();

	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;

		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		localStorage.setItem('isAuthenticated', JSON.stringify({ email: formData.email, name: '' }));
		navigate('/dashboard');
	};

	return (
		<form onSubmit={handleFormSubmit}>
			<label htmlFor='email'>Email</label>
			<input
				type='email'
				value={formData.email}
				name='email'
				placeholder='Введите Email'
				onChange={handleInputChange}
			/>

			<label htmlFor='password'>Пароль</label>
			<input
				type='password'
				value={formData.password}
				name='password'
				placeholder='Введите Пароль'
				onChange={handleInputChange}
			/>

			<button type='submit'>Войти</button>
		</form>
	);
};
