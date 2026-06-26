import React from 'react';
import { Link, useLocation } from 'react-router-dom';

import productConfig from 'config/productConfig';
import { DEFAULT_APP_LOGO } from 'utils/constants';
import { createPath } from 'utils/url';

const resolvePublicAsset = (path: string): string =>
	path.startsWith('./') ? createPath(`/${path.slice(2)}`) : path;

const logoSrc = (): string => {
	const configured = (window.APP_LOGO as string | undefined) || DEFAULT_APP_LOGO;
	return resolvePublicAsset(configured);
};

const navItems = [
	{ label: 'Home', to: '/' },
	{ label: 'Features', to: '/features' },
	{ label: 'Pricing', to: '/pricing' },
];

const adminLoginPath = createPath('/ui');

const WebHeader: React.FC = () => {
	const { pathname } = useLocation();

	return (
		<header className='product-site__header'>
			<div className='product-site__header-inner'>
				<Link to='/' className='product-site__brand'>
					<img src={logoSrc()} alt={productConfig.productName} />
				</Link>
				<nav className='product-site__nav' aria-label='Main'>
					{navItems.map((item) => (
						<Link
							key={item.to}
							to={item.to}
							className={`product-site__nav-link${pathname === item.to ? ' product-site__nav-link--active' : ''}`}
						>
							{item.label}
						</Link>
					))}
					<Link to={adminLoginPath} className='product-site__nav-cta'>
						Login
					</Link>
				</nav>
			</div>
		</header>
	);
};

export default WebHeader;
