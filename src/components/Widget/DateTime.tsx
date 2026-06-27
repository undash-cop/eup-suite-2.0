/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Datetime widget
 */

import React from 'react';
import dayjs from 'utils/dayjs';
import { DISPLAY_DATE } from 'app-ui/utils/constants';

interface IDateTimeProps {
	value?: string | null;
}

const DateTime: React.FC<IDateTimeProps> = ({ value }) => {
	if (!value) {
		return null;
	}

	return <>{dayjs(value).format(DISPLAY_DATE)}</>;
};

export default DateTime;
