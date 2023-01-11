/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Circle to prefix entities
 */

import React from 'react';
import { Tooltip } from 'antd';

interface ICircleProps {
	title: string;
	color: string;
}

const Circle: React.FC<ICircleProps> = ({ title, color }) => {
	return (
		<>
			<Tooltip title={title}>
				<div
					style={{
						backgroundColor: `${color}`,
						borderRadius: '50%',
						display: 'inline-block',
						height: '10px',
						marginRight: '8px',
						width: '10px',
					}}
				/>
			</Tooltip>
		</>
	);
};

export default Circle;
