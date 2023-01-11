/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Date widget
 */

import React from 'react';
import moment from 'moment';

import { DISPLAY_DATE } from 'app-ui/utils/constants';

interface IDateProps {
	value?: string;
}

const Date: React.FC<IDateProps> = ({ value }) => {

	if (!value) {
		return null;
	}

	return <>{moment(value).format(DISPLAY_DATE)}</>;
};

export default Date;
