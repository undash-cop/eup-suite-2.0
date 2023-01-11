/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Text widget
 */

import { Tooltip } from 'antd';
import React from 'react';

interface IInputProps {
	value?: string;
	type?: 'table' | 'detailedView';
}

const Input: React.FC<IInputProps> = ({ value, type }) => {
	if (type === 'table') {
		return (
			<Tooltip mouseEnterDelay={1} title={value} placement='topLeft'>
				{value}
			</Tooltip>
		);
	}

	return <>{value}</>;
};

export default Input;
