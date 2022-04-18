/**
 * @author Harish.R <harish.r@undash-cop.com>
 * @description mapOrder utility function
 */

import _ from 'lodash';

const mapOrder = (sourceArray: Record<string, any>[], order: string[], key: string): Record<string, any>[] => {
	if (_.isEmpty(order)) {
		return sourceArray;
	} else {
		return _.chain(sourceArray)
			.filter((val) => _.includes(order, val.key))
			.sortBy((item) => order.indexOf(_.get(item, key)))
			.value();
	}
};

export default mapOrder;
