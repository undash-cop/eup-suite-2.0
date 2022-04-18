/**
 * @author Harish.R <harish.r@undash-cop.com>
 * @description use Personalization
 */
import { useContext, useMemo } from 'react';
import _ from 'lodash';
import { ScreenContext } from './Provider';
import mapOrder from 'app-ui/utils/mapOrder';

interface IOptions {
	key: string;
	definations: Record<string, any>;
}

export interface IPersonalization {
	prefix: string;
	key: string;
	path: string;
	columns: any;
	fields: string[];
	definations: Record<string, any>;
	update: (key: string, value: string) => void;
}

const usePersonalization = (options: IOptions): IPersonalization => {
	const { attributes, config, update } = useContext<Record<string, any>>(ScreenContext);
	const { key, definations } = options;
	const { key: prefix } = config;
	return useMemo(() => {
		const path = key ? `${prefix}.${key}` : prefix;

		let columns;
		const columnsToPin = _.map(_.filter(JSON.parse(_.get(attributes, [path], null)), 'fixed'), 'key');
		if (_.has(attributes, path) && !_.isEmpty(JSON.parse(_.get(attributes, [path], null)))) {
			const columnsToFetch = _.map(JSON.parse(_.get(attributes, [path], null)), 'key');
			columns = _.isArray(definations)
				? mapOrder(definations, columnsToFetch, 'key')
				: _.compact(_.map(columnsToFetch, (item) => _.get(definations, item)));
		} else {
			columns = _.isArray(definations) ? definations : _.values(definations);
		}

		const fields = _.chain(definations).filter('rowKey').map('key').concat(_.map(columns, 'key')).uniq().value();

		let modifiedColumns = _.map(columns, (col) => {
			if (_.includes(columnsToPin, col.key)) {
				return { ...col, fixed: true };
			} else {
				return col;
			}
		});
		modifiedColumns = _.chain(modifiedColumns).filter('fixed').concat(modifiedColumns).uniq().value();

		return { key, prefix, path, columns: modifiedColumns, fields, definations, update };
	}, [key, prefix, attributes, update, definations]);
};

export default usePersonalization;
