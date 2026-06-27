import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import advancedFormat from 'dayjs/plugin/advancedFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(isSameOrAfter);
dayjs.extend(advancedFormat);

export const guessTimezone = (): string => dayjs.tz.guess();

export const getTimezoneNames = (): string[] => {
	if (typeof Intl !== 'undefined' && 'supportedValuesOf' in Intl) {
		return Intl.supportedValuesOf('timeZone');
	}
	return [guessTimezone()];
};

export default dayjs;
