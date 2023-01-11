/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Entity Widget
 */

import React from 'react';
import { Tooltip } from 'antd';
import { useValues } from 'kea';

import logic from 'logics/appLogic';
import { getEntityDisplayName } from 'utils/common';

interface IEntityProps {
	value: string;
	type?: 'table' | 'detailedView';
}

const Entity: React.FC<IEntityProps> = ({ value, type }) => {
	const { settings } = useValues(logic);

	if (!value) {
		return null;
	}

	const name = getEntityDisplayName(settings, value);

	if (type === 'table') {
		return (
			<Tooltip mouseEnterDelay={1} title={name} placement='topLeft'>
				{name}
			</Tooltip>
		);
	}

	return <>{name}</>;
};

export default Entity;
