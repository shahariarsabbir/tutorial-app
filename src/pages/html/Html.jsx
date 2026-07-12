import React, { useEffect } from 'react'

const Html = () => {
	useEffect(() => {
		document.title = 'Html tutorial'
	}, [])
	return (
		<div>
			<h1>hello from html</h1>
		</div>
	)
}

export default Html
