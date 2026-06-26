import React from 'react';
import { Typography } from 'antd';

import productConfig from 'config/productConfig';

const { Text } = Typography;

const WebFooter: React.FC = () => {
	const year = new Date().getFullYear();

	return (
		<footer className='product-site__footer'>
			<Text style={{ color: 'rgba(255,255,255,0.85)' }}>
				© {year} {productConfig.productName}. All rights reserved.
			</Text>
			<br />
			<Text style={{ color: 'rgba(255,255,255,0.65)' }}>
				{productConfig.builderCredit} —{' '}
				<a href={productConfig.builderUrl} target='_blank' rel='noopener noreferrer'>
					Undash-cop
				</a>
			</Text>
		</footer>
	);
};

export default WebFooter;
