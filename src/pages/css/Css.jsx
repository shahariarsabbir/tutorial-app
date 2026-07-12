import React, { useEffect } from 'react'
import './css.css'

const Css = () => {
	useEffect(() => {
		document.title = 'Css tutorial'
	}, [])
	return (
		<div>
			<h1>hello from css </h1>
		</div>
	)
}

export default Css
