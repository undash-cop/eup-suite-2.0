import React from 'react';
import { Link } from 'react-router-dom';

import productConfig, { getSalesMailto } from 'config/productConfig';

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
					<p>© {year} {productConfig.productName}. All rights reserved.</p>
					<p>
						Built by{' '}
						<a href={productConfig.builderUrl} target='_blank' rel='noopener noreferrer'>
							{productConfig.builderName}
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
};

export default WebFooter;
