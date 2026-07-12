import React from 'react'
import './home.css'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { Link } from 'react-router-dom'

const Home = () => {
	return (
		<div>
			<div className="home-banner-content">
				<div className="right-banner">
					<h1 className="h1-banner">LEARN CODING </h1>
					<p className="p-banner">Free Tutorials,example and references</p>
				</div>
				<div className="left-banner">
					<DotLottieReact
						src="https://lottie.host/6adf04f9-3b7d-431b-a7a0-5f2c5602822c/TUDxISWFnb.lottie"
						loop
						autoplay
						style={{ width: '600px', height: '300px' }}
					/>
				</div>
			</div>
			<div className="home-feature-section-html">
				<div className="feature-right">
					<h1>HTML</h1>
					<p>The Language For Building Web Pages</p>
					<Link className="learn-btn">Learn HTML</Link>
				</div>
				<div className="feature-left">
					<div className="feature-left-card">
						<div className="feature-card-title">
							<p>HTML Example</p>
						</div>
						<pre className="code-block">
							<code>
								{`<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <p>This is my first HTML page</p>
  </body>
</html>`}
							</code>
						</pre>
					</div>
				</div>
			</div>
			<div className="home-feature-section-css">
				<div className="feature-right">
					<h1>CSS</h1>
					<p>The Language For Styling Web Pages</p>
					<Link className="learn-btn">Learn CSS</Link>
				</div>
				<div className="feature-left">
					<div className="feature-left-card">
						<div className="feature-card-title">
							<p>CSS Example</p>
						</div>
						<pre className="code-block">
							<code>
								{`body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
}

h1 {
  color: #ff5722;
  text-align: center;
}

p {
  color: #333;
  font-size: 16px;
  text-align: center;
}`}
							</code>
						</pre>
					</div>
				</div>
			</div>
			<div className="home-feature-section-python">
				<div className="feature-right">
					<h1>PYTHON</h1>
					<p>A Popular Programing Language</p>
					<Link className="learn-btn" to="/python">
						Learn PYTHON
					</Link>
				</div>
				<div className="feature-left">
					<div className="feature-left-card">
						<div className="feature-card-title">
							<p>PYTHON Example</p>
						</div>
						<pre className="code-block">
							<code>
								<pre className="code-block">
									<code>
										{`# Simple Python Program

def greet(name):
    return f"Hello, {name}!"

print(greet("World"))

# Loop example
for i in range(5):
    print("Number:", i)`}
									</code>
								</pre>
							</code>
						</pre>
					</div>
				</div>
			</div>
			<div className="grid-section">
				<div className="card java-example">
					<h1>JAVA</h1>
					<p>A Programing Language</p>
					<Link className="learn-btn-grid">Learn JAVA</Link>
				</div>
				<div className="card php-example">
					<h1>PHP</h1>
					<p>A Web Server Programing Language</p>
					<Link className="learn-btn-grid">Learn PHP</Link>
				</div>
			</div>
			<div className="grid-section">
				<div className=" card nodejs-example">
					<h1>NODE</h1>
					<p>Javascript Runtime Enviroment </p>
					<Link className="learn-btn-grid">Learn NODE</Link>
				</div>
				<div className="card reactjs-example">
					<h1>REACT</h1>
					<p>A Javascript Library For Building Web Applications</p>
					<Link className="learn-btn-grid">Learn REACT</Link>
				</div>
			</div>
			<div className="grid-section">
				<div className="card sql-example">
					<h1>SQL</h1>
					<p>A Programing Language For Accessing Databases</p>
					<Link className="learn-btn-grid">Learn SQL</Link>
				</div>
				<div className="card django-example">
					<h1>DJANGO</h1>
					<p>A Python's FrameWork For Web Development </p>
					<Link className="learn-btn-grid">Learn DJANGO</Link>
				</div>
			</div>
		</div>
	)
}

export default Home
