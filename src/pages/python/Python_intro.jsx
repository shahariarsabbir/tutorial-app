import React, { useEffect } from 'react'
import './css/python_intro.css'
import { Link } from 'react-router-dom'

const Python_intro = () => {
	useEffect(() => {
		document.title = 'Introduction to Python'
	}, [])
	return (
		<div>
			<div>
				<h1>Python intro</h1>
				<div className="python-paginatio-upper">
					<div className="python-paginatio-upper-right">
						<Link to="/python">previous</Link>
					</div>
					<div className="python-paginatio-upper-left">
						<Link to="/python/python-intro">Next</Link>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Python_intro
