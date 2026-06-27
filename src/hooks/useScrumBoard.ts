import { useQuery, UseQueryResult } from 'react-query';
import client from 'client/index';
import dayjs from 'utils/dayjs';
import _ from 'lodash';

import { SCRUM_BOARD_COLUMNS } from 'utils/constants';

const CACHE_KEY_SCRUM_BOARD = 'query-scrum-board';

interface IScrumBoard {
	name: string;
	items: ScrumBoard[];
}

const useScrumBoard = (id: number, options: any): UseQueryResult<IScrumBoard> => {
	return useQuery(
		[CACHE_KEY_SCRUM_BOARD, id],
		async () => {
			const { data } = await client.ScrumBoardApi.getScrumBoard(id);
			const formattedData = _.groupBy(
				_.map(data, (d) => {
					d.dateadded = dayjs(d.dateadded).format('DD MMM, YYYY');
					d.duedate = d.duedate ? dayjs(d.duedate).format('YYYY-MM-DD') : '';
					return d;
				}),
				'status',
			);
			const finalData = _.cloneDeep(SCRUM_BOARD_COLUMNS);
			_.forEach(finalData, (column, id) => {
				_.set(
					finalData,
					[id, 'items'],
					_.get(
						formattedData,
						_.filter(_.keys(formattedData), (fd) => column.name === fd),
						[],
					),
				);
			});
			return finalData;
		},
		options,
	);
};

export default useScrumBoard;
export { CACHE_KEY_SCRUM_BOARD };
