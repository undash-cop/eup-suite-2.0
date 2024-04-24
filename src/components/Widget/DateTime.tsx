/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Datetime widget
 */

import React from 'react';
import moment from 'moment';
import { DISPLAY_DATE } from 'app-ui/utils/constants';

interface IDateTimeProps {
	value?: string | null;
}

const DateTime: React.FC<IDateTimeProps> = ({ value }) => {
	if (!value) {
		return null;
	}

	return <>{moment(value).format(DISPLAY_DATE)}</>;
};

export default DateTime;
