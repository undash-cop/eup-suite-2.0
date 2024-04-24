/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Widget for activities reference
 */

import React from 'react';
import _ from 'lodash';
import { useValues } from 'kea';

import Circle from './Circle';
import SelfLink from './SelfLink';
import logic from 'logics/appLogic';
import { ENTITY } from 'utils/constants';
import { getEntityDisplayName } from 'utils/common';

interface IReference {
	id: number;
	title: string;
	reference?: string;
}

interface IReferenceProps {
	value?: IReference[] | null;
}

const Reference: React.FC<IReferenceProps> = ({ value }) => {
	const { settings } = useValues(logic);

	if (_.isEmpty(_.compact(value))) {
		return null;
	}

	return (
		<>
			{_.map(_.compact(value), (item) => {
				const { title, id } = item;
				if (!title) {
					return null;
				}

				if (!id || !title) {
					return <div key={_.toString(item)}>{title}</div>;
				}

				const entity = _.get(ENTITY, 'contact');
				return (
					<div key={id}>
						<SelfLink entityId={id} entity={title}>
							<Circle color={entity.color} title={getEntityDisplayName(settings, title)} />
							{title}
						</SelfLink>
					</div>
				);
			})}
		</>
	);
};

export default Reference;
