/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Owner Widget
 */

import React from 'react';
import _ from 'lodash';
import { Tooltip } from 'antd';

import { getOwnerName } from 'utils/common';

interface IOwnerProps {
	value?: Users | Users[];
	type?: 'table' | 'detailedView';
}

const Owner: React.FC<IOwnerProps> = ({ value, type }) => {
	if (!value) {
		return null;
	}

	if (_.isString(value)) {
		return <>{value}</>;
	}

	if (_.isArray(value)) {
		const component = _.map(value, (val) => {
			return (
				<div key={val.email} className='ellipsis'>
					{getOwnerName(val)}
				</div>
			);
		});

		if (type === 'table') {
			const options = _.join(_.compact(_.map(value, (val) => getOwnerName(val))), ', ');

			return (
				<Tooltip mouseEnterDelay={1} title={component} placement='topLeft'>
					{options}
				</Tooltip>
			);
		}

		return <>{component}</>;
	}

	if (type === 'table') {
		return (
			<Tooltip mouseEnterDelay={1} title={value.name ?? value.email} placement='topLeft'>
				{getOwnerName(value)}
			</Tooltip>
		);
	}

	return <>{getOwnerName(value)}</>;
};

export default Owner;
