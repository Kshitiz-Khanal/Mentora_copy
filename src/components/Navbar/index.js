import './index.scss';

import React from 'react';
import { Col, Row } from 'react-flexbox-grid';
import { Link } from 'react-router-dom';
import Logo from '../../components/Logo';

const Navbar = () => (
	<div className="navbar">
		<div className="navbar__wrapper" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
			<div className="navbar__logo">
				<Logo />
			</div>
			<div className="navbar__links-wrapper">
				<Link 
					to="/login" 
					className="navbar__button" 
					style={{
						padding: '10px 20px',
						backgroundColor: '#007bff',
						color: '#fff',
						borderRadius: '5px',
						textDecoration: 'none',
						fontWeight: 'bold',
						transition: 'background-color 0.3s ease',
					}}
					onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
					onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
				>
					Login
				</Link>
			</div>
		</div>
	</div>
);

export default Navbar;
