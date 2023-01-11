/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Link widget
 */

import React, { PropsWithChildren } from 'react';
import _ from 'lodash';
import { Tooltip } from 'antd';

interface ILinkProps {
	value?: string;
	readPretty?: boolean;
	type?: 'table' | 'detailedView';
	onClick?: () => void;
}

/**
 * TODO - Update pattern to support following URL
 * linkedin.com/in/abiodun-“abi”-omoloja-md-mba-cpe-7757aa52
 *
 */

export const pattern = new RegExp(
	'^(https?:\\/\\/)?' +
		'((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' +
		'((\\d{1,3}\\.){3}\\d{1,3}))' +
		'(\\:\\d+)?(\\/[-a-z\\d%_.~+”“]*)*' +
		'(\\?[;&a-z\\d%_.~+=-]*)?' +
		'(\\#[-a-z\\d_]*)?$',
	'i',
);

const PROTOCOL_PATTEN = /^(?:(ht|f)tp(s?):\/\/)/;

const Link: React.FC<PropsWithChildren<ILinkProps>> = (props) => {
	const { children, value, readPretty, type, onClick } = props;

	if (!value) {
		return null;
	}

	if (readPretty) {
		return <>{value}</>;
	}
	const url = _.isString(value) && !PROTOCOL_PATTEN.test(value) ? `https://${value}` : value;

	if (pattern.test(url)) {
		const link = children ?? value;

		if (type === 'table') {
			return (
				<Tooltip mouseEnterDelay={1} title={link} placement='topLeft'>
					<a href={url} rel='noreferrer' target='_blank'>
						{link}
					</a>
				</Tooltip>
			);
		}

		return (
			<a href={url} rel='noreferrer' target='_blank' onClick={onClick}>
				{link}
			</a>
		);
	}

	if (children) {
		return null;
	}

	return <span>{value}</span>;
};

export default Link;
