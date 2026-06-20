/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Percent widget
 */

import _ from 'lodash';
import React from 'react';

interface IProps {
	value: number;
}

export const locales = 'en-US';
export const options = {
	style: 'percent' as const,
	minimumFractionDigits: 0,
	maximumFractionDigits: 2,
	notation: 'compact' as const,
};

const Percent: React.FC<IProps> = (props) => {
	const { value } = props;

	if (_.isNumber(value) && _.isFinite(value)) {
		return <>{Intl.NumberFormat(locales, options).format(value)}</>;
	}

	return <>{'-'}</>;
};

export default Percent;
