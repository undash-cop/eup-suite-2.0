/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Component to display fields and values in entity screen
 */

import React, { useMemo } from 'react';
import _ from 'lodash';
import log from 'loglevel';
import { Descriptions } from 'antd';
import { useValues } from 'kea';

import SelfLink from './SelfLink';
import Widget from './Widget';
import logic from 'logics/appLogic';
import { isReference, isOnMultiMode, isValueAbsent } from 'utils/definition';

interface IProps {
	entity: string;
	data?: Record<string, any>;
}

interface IConfig extends Omit<IGroup, 'fields'> {
	fields: IEntityDefinition[];
}
interface IGroup {
	key: string;
	name: string;
	enable: boolean;
	fields: string[];
}

const EntityDescription: React.FC<IProps> = (props) => {
	const { entity, data } = props;
	const { settings, definitions } = useValues(logic);

	const config = useMemo(() => {
		const groups: IConfig[] = [];
		const keyedDefinitions = _.keyBy(_.get(definitions, entity), 'field');

		_.forEach(_.get(settings, ['groups', entity]), (item: IGroup) => {
			const fieldDefinitions: IEntityDefinition[] = [];

			_.forEach(item.fields, (field) => {
				const definition = _.get(keyedDefinitions, field);

				if (_.isEmpty(definition)) {
					log.info(`No definition found for field: ${field}`);
					return;
				}

				if (definition.widgettype === 'RichText') {
					return;
				}

				fieldDefinitions.push(definition);
			});

			if (_.isEmpty(fieldDefinitions)) {
				return;
			}

			groups.push({
				...item,
				fields: fieldDefinitions,
			});
		});

		return groups;
	}, [settings, definitions, entity]);

	return (
		<>
			{_.map(config, ({ key, name, fields }: IConfig) => {
				return (
					<Descriptions
						className='field-description'
						colon={false}
						column={1}
						key={key}
						layout='vertical'
						size='small'
						title={name}
					>
						{_.map(fields, (definition) => {
							const { widgettype, field, displayname, relationfield, entityname, id, relation } =
								definition;
							const isRef = isReference(definition);
							const isMulti = isOnMultiMode(definition);
							const value =
								isRef && isMulti
									? _.get(data, field)
									: _.get(data, isRef && relationfield ? relationfield : field);

							if (isValueAbsent(value, definition)) {
								return (
									<Descriptions.Item key={id} label={displayname}>
										{'-'}
									</Descriptions.Item>
								);
							}

							const path = _.last(_.split(relationfield, '.'));

							if (isMulti && isRef && relation && path) {
								return (
									<Descriptions.Item key={id} label={displayname}>
										{_.map(value, (record) => (
											<div key={record.id}>
												<SelfLink entity={relation.entityname} entityId={record.id}>
													{_.get(record, path)}
												</SelfLink>
											</div>
										))}
									</Descriptions.Item>
								);
							}

							const widget = isRef && relation ? relation?.widgettype : widgettype;
							const entityid = _.get(data, _.concat(_.initial(_.split(relationfield, '.')), 'id'));

							const children = (
								<Widget
									definition={definition}
									entityname={entityname}
									entityid={entityid}
									value={value}
									widget={widget}
									type='detailedView'
								/>
							);

							return (
								<Descriptions.Item key={id} label={displayname}>
									{relation && isRef ? (
										<SelfLink entity={relation?.entityname} entityId={entityid}>
											{children}
										</SelfLink>
									) : (
										children
									)}
								</Descriptions.Item>
							);
						})}
					</Descriptions>
				);
			})}
		</>
	);
};

export default EntityDescription;
