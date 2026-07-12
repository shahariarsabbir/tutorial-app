import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Main from './layout/Main'
import Path from './layout/Path'

import Home from './pages/home/Home'
import Python from './pages/python/Python'
import Html from './pages/html/Html'
import Css from './pages/css/Css'
import Python_intro from './pages/python/Python_intro'

function App() {
	const router = createBrowserRouter([
		{
			path: '/',
			element: <Main />,
			children: [
				{
					index: true,
					element: <Home />,
				},
			],
		},
		{
			path: '/',
			element: <Path />,
			children: [
				{
					path: 'python',
					children: [
						{ index: true, element: <Python /> },
						{
							path: 'python-intro',
							element: <Python_intro />,
						},
					],
				},
				{
					path: 'html',
					element: <Html />,
				},
				{
					path: 'css',
					element: <Css />,
				},
			],
		},
	])

	return <RouterProvider router={router} />
}

export default App
