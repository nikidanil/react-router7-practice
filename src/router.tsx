import { createBrowserRouter } from 'react-router';
import { Dashboard, Home, Login, Profile, RootLayout, Settings, Stats } from './routes';
import { statsLoader } from './loaders/statsLoader';
import { authLoader } from './loaders/authLoader';
import { profileLoader } from './loaders/profileLoader';

export const router = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: 'login',
				element: <Login />,
			},
			{
				path: 'dashboard',
				element: <Dashboard />,
				loader: authLoader,
				id: 'dashboard',
				children: [
					{
						path: 'profile',
						element: <Profile />,
						loader: profileLoader,
					},
					{
						path: 'settings',
						element: <Settings />,
						loader: profileLoader,
					},
					{
						path: 'stats',
						element: <Stats />,
						loader: statsLoader,
					},
				],
			},
		],
	},
]);
