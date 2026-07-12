import React, { useEffect } from 'react'
import './css/python.css'
import { Link, Outlet } from 'react-router-dom'

const Python = () => {
	useEffect(() => {
		document.title = 'Python Tutorial'
	}, [])
	return (
		<>
			<div className="python-content">
				<h1>Python Tutorial</h1>
			</div>

			<div className="python-paginatio-upper">
				<div className="python-paginatio-upper-right">
					<Link to="/">Home</Link>
				</div>
				<div className="python-paginatio-upper-left">
					<Link to="/python/python-intro">Next</Link>
				</div>
			</div>
			<div className="python-content-start">
				<h1>What is Python?</h1>
				<p>
					Python is a popular programming language. It was created by Guido van
					Rossum, and released in 1991.
				</p>
			</div>
		</>
	)
}

export default Python
