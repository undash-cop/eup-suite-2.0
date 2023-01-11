/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Paragraph widget
 */

import React from 'react';
import { Tooltip } from 'antd';

interface IProps {
	value?: string;
	type?: 'table' | 'detailedView';
}

const Paragraph: React.FC<IProps> = ({ value, type }) => {
	if (type === 'table') {
		return (
			<Tooltip mouseEnterDelay={1} title={value} placement='topLeft'>
				{value}
			</Tooltip>
		);
	}

	return <>{value}</>;
};

export default Paragraph;
