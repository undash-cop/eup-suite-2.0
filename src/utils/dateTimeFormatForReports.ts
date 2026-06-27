import dayjs from 'utils/dayjs';
import _ from 'lodash';
import { DATE_TIME, YEAR_DATE_WITH_AM } from 'app-ui/utils/constants';

const dateTimeFormatForReports = (data: any = []) => {
	return _.map(data, (record) => {
		return {
			...record,
			Time: dayjs(record.Time).format(DATE_TIME),
		};
	});
};

export default dateTimeFormatForReports;

export const getDatefromEpoch = (date: number) => {
	const parsedDate = dayjs.unix(date);
	if (date && parsedDate.isValid()) {
		return parsedDate.format(YEAR_DATE_WITH_AM);
	}
	return date;
};
