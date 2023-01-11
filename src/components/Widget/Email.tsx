/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Email
 */

import React from 'react';
import _ from 'lodash';
import log from 'loglevel';
import { Tooltip } from 'antd';

import EventBus from 'utils/EventBus';

interface IProps {
	value?: string;
	entityname?: string;
	entityid?: number;
	readPretty?: boolean;
	type?: 'table' | 'detailedView';
}

const pattern = new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);

const Email: React.FC<IProps> = (props) => {
	const { value, entityname, entityid, readPretty, type } = props;

	const handleClick = () => {
		if (value && entityname && entityid) {
			EventBus.publish('compose-mail', { email: value, entityname, ids: _.castArray(entityid) });
		} else {
			log.error(`Missing email: ${value} or entityname: ${entityname} or entityid: ${entityid}`);
		}
	};

	if (!value) {
		return null;
	} else if (pattern.test(_.toLower(value)) && !readPretty) {
		const component = <a onClick={handleClick}>{value}</a>;

		if (type === 'table') {
			return (
				<Tooltip mouseEnterDelay={1} title={value} placement='topLeft'>
					{component}
				</Tooltip>
			);
		}

		return component;
	}

	return <>{value}</>;
};

export default Email;
