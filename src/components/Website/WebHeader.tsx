import React from 'react';
import { Button } from 'antd';
import { Link } from 'react-router-dom';

import productConfig from 'config/productConfig';
import { createPath } from 'utils/url';

const logoSrc = (): string => {
	const configured = window.APP_LOGO as string | undefined;
	if (configured) {
		return configured.startsWith('./') ? createPath(`/${configured.slice(2)}`) : configured;
	}
	return createPath('/svg/logo.png');
};

const WebHeader: React.FC = () => {
	return (
		<header className='product-site__header'>
			<Link to='/' className='product-site__brand'>
				<img src={logoSrc()} alt={productConfig.productName} />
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
