/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Tab names
 */

import React from 'react';
import { Badge } from 'antd';

interface IProps {
	title: string;
	count?: number;
}

const Tab: React.FC<IProps> = (props) => {
	const { title, count } = props;

	return (
		<>
			{title}&nbsp;
			<Badge
				showZero
				overflowCount={999}
				count={count}
				style={{
					color: '#999',
					backgroundColor: '#efefef',
				}}
			/>
		</>
	);
};

export default Tab;
