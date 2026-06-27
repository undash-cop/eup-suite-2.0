import dayjs, { type Dayjs } from 'dayjs';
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

export const TASK_CALENDAR_PAST_YEARS = 10;
export const TASK_CALENDAR_FUTURE_YEARS = 15;

export const getTaskCalendarValidRange = (): [Dayjs, Dayjs] => [
	dayjs().subtract(TASK_CALENDAR_PAST_YEARS, 'year').startOf('year'),
	dayjs().add(TASK_CALENDAR_FUTURE_YEARS, 'year').endOf('year'),
];

export const isOutsideTaskCalendarRange = (date: Dayjs): boolean => {
	const [start, end] = getTaskCalendarValidRange();
	return date.isBefore(start, 'day') || date.isAfter(end, 'day');
};

export default dayjs;
