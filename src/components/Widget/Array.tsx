/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Array widget
 */

import React from 'react';
import _ from 'lodash';
import { Tooltip } from 'antd';

import SelfLink from './SelfLink';
import Widget from './Widget';
import { isReference } from 'utils/definition';

interface IProps {
	value: any;
	widget: string;
	definition: IEntityDefinition;
	entityname: string;
	entityid: number | undefined;
	type: 'table' | 'detailedView';
}

const Array: React.FC<IProps> = (props) => {
	const { value, widget, entityname, entityid, definition, type } = props;

	if (_.isEmpty(value) || !definition) {
		return null;
	}

	const { relationfield, relation } = definition;

	const path = _.last(_.split(relationfield, '.'));
	if (_.isArray(value)) {
		if (isReference(definition) && path && relation) {
			const tooltip = _.map(value, (record) => <div key={record.id}>{_.get(record, path)}</div>);

			return (
				<Tooltip title={tooltip} mouseEnterDelay={2} placement='topLeft'>
					{_.map(value, (record, index) => (
						<span key={record.id} className='ellipsis'>
							{index > 0 && ', '}
							<SelfLink entity={relation.entityname} entityId={record.id} showOnlyPreview={true}>
								{_.get(record, path)}
							</SelfLink>
						</span>
					))}
				</Tooltip>
			);
		}
	}

	if (isReference(definition) && path && relation) {
		return (
			<SelfLink entity={relation.entityname} entityId={value.id} showOnlyPreview={true}>
				{_.get(value, path)}
			</SelfLink>
		);
	}

	return (
		<Widget
			value={value}
			widget={widget}
			entityname={entityname}
			entityid={entityid}
			definition={definition}
			type={type}
		/>
	);
};

export default Array;
