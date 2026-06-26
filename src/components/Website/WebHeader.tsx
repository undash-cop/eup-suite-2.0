import React from 'react';
import { Button } from 'antd';
import { Link } from 'react-router-dom';

import productConfig from 'config/productConfig';

const WebHeader: React.FC = () => {
	return (
		<header className='product-site__header'>
			<Link to='/' className='product-site__brand'>
				<img src={window.APP_LOGO || './svg/app-logo.png'} alt={productConfig.productName} />
				<span>{productConfig.productName}</span>
			</Link>
			<nav className='product-site__nav'>
				<Link to='/'>
					<Button type='link'>Home</Button>
				</Link>
				<Link to='/features'>
					<Button type='link'>Features</Button>
				</Link>
				<Link to='/pricing'>
					<Button type='link'>Pricing</Button>
				</Link>
				<Link to='/ui'>
					<Button type='primary'>Login</Button>
				</Link>
			</nav>
		</header>
	);
};

export default WebHeader;
