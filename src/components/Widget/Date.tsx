/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Date widget
 */

import React from 'react';
import dayjs from 'utils/dayjs';

import { DISPLAY_DATE } from 'app-ui/utils/constants';

interface IDateProps {
	value?: string;
}

const Date: React.FC<IDateProps> = ({ value }) => {

	if (!value) {
		return null;
	}

	return <>{dayjs(value).format(DISPLAY_DATE)}</>;
};

export default Date;
