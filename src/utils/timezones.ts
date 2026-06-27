import _ from 'lodash';

import { getTimezoneNames } from './dayjs';

export const TIMEZONE_OPTIONS = _.map(getTimezoneNames(), (value) => ({
	label: value,
	value,
}));
