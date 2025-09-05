import './index.scss';

import React from 'react';

const Logo = ({ inverse }) => (
	<img
		alt="Mentora"
		className="logo"
		src={`images/mentora.png`}
		style={{ backgroundColor: 'transparent' }} // Added transparent background
	/>
);

export default Logo;
