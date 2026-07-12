import React from 'react'
import './header.css'
import { NavLink, Link } from 'react-router-dom'

const Header = () => {
	return (
		<>
			<div className="logo-content">
				<Link to="/">SM'S point</Link>
			</div>
			<nav className="navbar-content">
				<NavLink>java</NavLink>
				<NavLink to="/python">python</NavLink>
				<NavLink>c</NavLink>
				<NavLink>reactjs</NavLink>
				<NavLink>nodejs</NavLink>
				<NavLink>javascript</NavLink>
				<NavLink>django</NavLink>
				<NavLink>expressjs</NavLink>
				<NavLink to="/html">html</NavLink>
				<NavLink to="/css">css</NavLink>
			</nav>
		</>
	)
}

export default Header
