/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Number widget
 */

import React from 'react';
import _ from 'lodash';

interface INumberProps {
	value?: string | number;
}

const Number: React.FC<INumberProps> = ({ value }) => {
	if (!value && value !== 0) {
		return null;
	}

	return <>{_.toNumber(value)}</>;
};

export default Number;
