/**
 * @author Harish.R <harish.r@314ecorp.com>
 * @description Header component
 */

import React, { useState } from 'react';
import { useValues } from 'kea';
import { Layout } from 'antd';

import appLogic from 'logics/AppLogic';

/**
 * functional component for Header
 */
const Header = () => {
	const [imgSrc, updateSrc] = useState(window.LOGO);
	const { brandName } = useValues(appLogic);

	return (
		<Layout.Header className='headerStyle'>
			<div className={'imageWrapperStyle'}>
				<img
					height={50}
					src={imgSrc}
					onError={() => updateSrc('./svg/logo.png')}
					alt={`${brandName} Logo`}
					className='attachment-large size-large'
				/>
			</div>
		</Layout.Header>
	);
};

export default Header;
