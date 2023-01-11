/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Rate widget
 */

import _ from 'lodash';
import React from 'react';

interface IProps {
	value: number;
}

const Rate: React.FC<IProps> = (props) => {
	const { value } = props;

	if (!value && !_.isNumber(value)) {
		return null;
	}

	return <>{value}</>;
};

export default Rate;
