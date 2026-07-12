import React from 'react'
import { Link } from 'react-router-dom'
import './footer.css'

export default function Footer() {
	return (
		<footer className="footer">
			<div className="footer-container">
				<div className="footer-column">
					<h3>Learn</h3>
					<Link to="/html">HTML</Link>
					<Link to="/css">CSS</Link>
					<Link to="/javascript">JavaScript</Link>
					<Link to="/python">Python</Link>
				</div>

				<div className="footer-column">
					<h3>Practice</h3>
					<Link to="">Exercises</Link>
					<Link to="">Quizzes</Link>
					<Link to="">Projects</Link>
				</div>

				<div className="footer-column">
					<h3>SM's point</h3>
					<Link to="/about">About</Link>
					<Link to="/contact">Contact</Link>
					<Link to="/careers">Careers</Link>
				</div>

				<div className="footer-column">
					<h3>Follow Us</h3>
					<Link to="/facebook">Facebook</Link>
					<Link to="/twitter">Twitter</Link>
					<Link to="/github">GitHub</Link>
				</div>
			</div>

			<div className="footer-bottom">
				<p>© 2026 My Learning Platform. All rights reserved.</p>
			</div>
		</footer>
	)
}
