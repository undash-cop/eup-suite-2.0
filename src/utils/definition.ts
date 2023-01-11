/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Definition utils
 */

import _ from 'lodash';
import log from 'loglevel';

import { ENTITY } from 'utils/constants';

const isListOfValues = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'getListOfValues';
};

const isUniversalSearch = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'universalSearch';
};

const isOnMultiMode = (definition: any): boolean => {
	return _.get(definition, 'widget-props.mode') === 'multiple';
};

const isPenknifeUsers = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'getPenknifeUsers';
};

const isPipeline = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'getPipelines';
};

const isOpenJobs = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'getOpenJobs';
};

const isActivityTypes = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'getActivityTypes';
};

const isStates = (definition: any): boolean => {
	return _.get(definition, 'widget-props.api') === 'getStates';
};

const isLink = (definition: any): boolean => {
	return _.get(definition, 'widgettype') === 'Link';
};

const isAddress = (definition: any): boolean => {
	return _.get(definition, 'widgettype') === 'Address';
};

const isRichText = (definition: any): boolean => {
	return _.get(definition, 'widgettype') === 'RichText';
};

const isReadonly = (definition: any): boolean => {
	return _.get(definition, 'widget-props.readonly', false) === true;
};

const isRequired = (definition: any): boolean => {
	return _.get(definition, 'isrequired', false) === true;
};

const isHidden = (definition: any): boolean => {
	return _.get(definition, 'widget-props.hidden', false) === true;
};

const isReference = (definition: any): boolean => {
	return _.get(definition, 'fieldtype') === 'reference';
};

const isContactReferenceWithXReaction = (definition: any): boolean => {
	const reactions = _.get(definition, 'widget-props.x-reactions');
	return _.isArray(reactions) && _.includes(reactions, '{{useContactsByAccount(contactDataSource)}}');
};

const isContactReference = (definition: any): boolean => {
	return _.get(definition, 'relation.entityname') === ENTITY.contact.name;
};

const isSystemField = (definition: any): boolean => {
	return _.get(definition, 'fieldtype') === 'system' || isReference(definition);
};

const isOptions = (definition: any): boolean => {
	return _.get(definition, 'widgettype') === 'Select' && _.isArray(_.get(definition, 'widget-props.options'));
};

const isPhoneNumber = (definition: any): boolean => {
	return _.get(definition, 'widgettype') === 'Phone';
};

const isDate = (definition: any): boolean => {
	return _.get(definition, 'widgettype') === 'Date';
};


const isTimezone = (definition: any): boolean => {
	return definition.widgettype === 'Timezone';
};

const isValueAbsent = (value: any, definition: any): boolean => {
	if (value === null || value === undefined) {
		return true;
	}

	if (isAddress(definition)) {
		return _.isEmpty(_.compact(_.values(value)));
	}

	return false;
};

const getEntityDefinition = (definitions: any, graphDefinition: any): any => {
	const entityWiseDefinitions = _.groupBy(definitions, 'entityname');

	return _.mapValues(entityWiseDefinitions, (defs) => {
		const results: any[] = [];
		_.forEach(defs, (def) => {
			if (isHidden(def)) {
				// Ignore all hidden fields
				return;
			}

			if (!isReference(def) || _.isNull(def.relationname)) {
				// If field is not reference or relation name is not present, No change to definition
				results.push(def);
				return;
			}

			const relationName = def.relationname;
			const referenceFrom = def.entityname;
			const reference = _.find(graphDefinition, { name: relationName });
			if (!reference) {
				// Reference not found. We consider this definition as invalid and ignore it silently
				log.warn(
					'Following Entity Graph Definition not found. \nRelation name: ',
					relationName,
					' \nEntity: ',
					referenceFrom,
					' \nDefinition: ',
					def,
				);
				return;
			}

			let referenceTo;
			if (_.includes([reference.from, reference.to], def.entityname)) {
				referenceTo = reference?.from === referenceFrom ? reference?.to : reference?.from;
			} else {
				referenceTo = def.field;
			}

			const relation = _.find(definitions, {
				entityname: referenceTo,
				field: _.last(_.split(def.relationfield, '.')),
			});

			if (!relation) {
				// Referenced field not found. We consider this definition as invalid and ignore it silently
				log.warn(
					`Following Field ${def.relationfield} not found. \nRelation name: `,
					relationName,
					' \nEntity: ',
					referenceFrom,
					' \nDefinition: ',
					def,
				);
				return;
			}

			results.push({ ...def, relation, reference });
		});

		return results;
	});
};

const getEntityGraphDefinition = (definitions: any, graphDefinition: any): any => {
	const results: any[] = [];
	const jobSubmission = _.find(graphDefinition, { name: 'JobSubmission' });
	_.forEach(_.get(jobSubmission, 'fields', []), (def) => {
		if (isHidden(def)) {
			return;
		}

		if (!isReference(def)) {
			results.push(def);
			return;
		}

		const relation = _.find(definitions, {
			entityname: def.field,
			field: _.last(_.split(def.relationfield, '.')),
		});

		const relationName = def.relationname;

		if (!relation) {
			// Referenced field not found. We consider this definition as invalid and ignore it silently
			log.warn(
				`Following Field ${def.relationfield} not found. \nRelation name: `,
				relationName,
				' \nEntity: ',
				def.field,
				' \nDefinition: ',
				def,
			);
			return;
		}

		results.push({ ...def, relation: { ...relation, isrequired: def.isrequired } });
	});

	return results;
};

export {
	getEntityDefinition,
	getEntityGraphDefinition,
	isActivityTypes,
	isAddress,
	isContactReference,
	isContactReferenceWithXReaction,
	isDate,
	isHidden,
	isOpenJobs,
	isLink,
	isListOfValues,
	isOnMultiMode,
	isOptions,
	isPenknifeUsers,
	isPhoneNumber,
	isPipeline,
	isReadonly,
	isReference,
	isRequired,
	isRichText,
	isStates,
	isSystemField,
	isTimezone,
	isUniversalSearch,
	isValueAbsent,
};
