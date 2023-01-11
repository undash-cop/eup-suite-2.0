/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Default widget
 */

import React from 'react';
import _ from 'lodash';

interface IDefaultProps {
	value?: any;
}

const Default: React.FC<IDefaultProps> = ({ value }) => {
	if (!value) {
		return null;
	}
	if (_.isObject(value)) {
		return <>{JSON.stringify(value, null, '\t')}</>;
	}

	return <>{value}</>;
};

export default Default;
