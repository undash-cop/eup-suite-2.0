import React from 'react';
import { Link } from 'react-router-dom';

import productConfig, { getSalesMailto } from 'config/productConfig';
import { createPath } from 'utils/url';

const adminLoginPath = createPath('/ui');

const WebFooter: React.FC = () => {
	const year = new Date().getFullYear();

	return (
		<footer className='product-site__footer'>
			<div className='product-site__footer-inner'>
				<div className='product-site__footer-grid'>
					<div className='product-site__footer-brand'>
						<p className='product-site__footer-logo'>{productConfig.productName}</p>
						<p className='product-site__footer-tagline'>{productConfig.tagline}</p>
						<a className='product-site__footer-email' href={getSalesMailto()}>
							{productConfig.salesEmail}
						</a>
					</div>

					{productConfig.footerLinks.map((group) => (
						<div className='product-site__footer-column' key={group.title}>
							<p className='product-site__footer-heading'>{group.title}</p>
							<ul className='product-site__footer-links'>
								{group.links.map((link) => (
									<li key={link.label}>
										{link.external ? (
											<a href={link.href} target='_blank' rel='noopener noreferrer'>
												{link.label}
											</a>
										) : link.href === '/ui' ? (
											<Link to={adminLoginPath}>{link.label}</Link>
										) : (
											<Link to={link.href}>{link.label}</Link>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className='product-site__footer-bottom'>
					<span>
						© {year} {productConfig.productName}. All rights reserved.
					</span>
					<span className='product-site__footer-divider' aria-hidden='true'>
						·
					</span>
					<span>
						Built by{' '}
						<a href={productConfig.builderUrl} target='_blank' rel='noopener noreferrer'>
							{productConfig.builderName}
						</a>
					</span>
				</div>
			</div>
		</footer>
	);
};

export default WebFooter;
