/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Array tag widget
 */

import React from 'react';
import _ from 'lodash';
import { Tag } from 'antd';

interface ITagsProps {
	values?: string[];
}

const Tags: React.FC<ITagsProps> = ({ values }) => {
	if (_.isEmpty(values)) {
		return null;
	}

	return (
		<>
			{_.map(values, (value) => {
				<Tag key={_.toString(value)}>{value}</Tag>;
			})}
		</>
	);
};

export default Tags;
