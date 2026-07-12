import React from 'react'
import './path.css'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Header from '../shared/Header/Header'
import Footer from '../shared/Footer/Footer'

const Path = () => {
	const location = useLocation()
	const isPython = location.pathname.startsWith('/python')
	return (
		<>
			<Header />
			<div className="home-content">
				<div className="right-content">
					<h3>Python Tutorials</h3>
					{isPython && (
						<ul>
							<li>
								<NavLink
									to="/python/python-intro"
									className={({ isActive }) =>
										isActive ? 'active' : undefined
									}
								>
									Python Intro
								</NavLink>
							</li>
						</ul>
					)}
				</div>
				<div className="left-content">
					<Outlet />
				</div>
			</div>
			<Footer />
		</>
	)
}

export default Path
