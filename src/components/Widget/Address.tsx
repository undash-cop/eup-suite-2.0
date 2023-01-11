/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Address widget
 */

import React from 'react';
import _ from 'lodash';
import { Tooltip } from 'antd';

interface AddressData {
	address1?: string;
	address2?: string;
	city?: string;
	country?: string;
	state?: string;
	zip?: string;
}

interface IAddressProps {
	value?: AddressData;
	type?: 'table' | 'detailedView';
}

const Address: React.FC<IAddressProps> = ({ value, type }) => {
	if (_.isEmpty(value)) {
		return null;
	}

	const address = _.join(
		_.compact([value?.address1, value?.address2, value?.city, value?.state, value?.country, value?.zip]),
		' ',
	);

	if (type === 'table') {
		return (
			<Tooltip mouseEnterDelay={1} title={address} placement='topLeft'>
				{address}
			</Tooltip>
		);
	}

	return <>{address}</>;
};

export default Address;
