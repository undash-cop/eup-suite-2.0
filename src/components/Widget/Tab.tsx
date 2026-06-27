/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Tab label with optional count badge
 */

import React from 'react';
import { Badge } from 'antd';

interface IProps {
	title: string;
	count?: number;
}

const Tab: React.FC<IProps> = ({ title, count }) => (
	<span className='eup-tab-label'>
		{title}
		{typeof count === 'number' ? (
			<Badge count={count} showZero overflowCount={999} className='eup-tab-label__badge' />
		) : null}
	</span>
);

export default Tab;
