import { NavLink, Outlet } from 'react-router';

export const RootLayout = () => {
	return (
		<>
			<header className='header'>
				<nav>
					<NavLink to='/'>Главная</NavLink>
					<NavLink to='/login'>Авторизация</NavLink>
					<NavLink to='/dashboard'>Дашбоард</NavLink>
				</nav>
			</header>
			<main>
				<Outlet />
			</main>
		</>
	);
};
