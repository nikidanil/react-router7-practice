import { NavLink, Outlet } from 'react-router';

export const Dashboard = () => {
	return (
		<>
			<header>
				<nav>
					<NavLink to='profile'>Профиль</NavLink>
					<NavLink to='settings'>Настройки</NavLink>
					<NavLink to='stats'>Статистика</NavLink>
				</nav>
			</header>

			<main>
				<Outlet />
			</main>
		</>
	);
};
