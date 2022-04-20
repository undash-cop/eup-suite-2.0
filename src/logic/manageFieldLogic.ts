/* eslint-disable @typescript-eslint/no-namespace */
import _ from 'lodash';
import { kea, MakeLogicType, isBreakpoint } from 'kea';

import client from 'client/index';
import { ENTITY } from 'utils/constants';

declare namespace ManageFieldLogicType {
	interface Value {
		modalType: string;
		entityName: string;
		isLoading: boolean;
		isError: boolean;
		record: ManageFieldsNS.EntityDefinition;
		definition: ManageFieldsNS.EntityDefinition[];
		originalDefinition: ManageFieldsNS.EntityDefinition[];
		isEdited: boolean;
	}

	interface Action {
		resetForm: () => void;
		setApiError: () => void;
		setData: (data: ManageFieldsNS.EntityDefinition[]) => { data: ManageFieldsNS.EntityDefinition[] };
		setModalType: (modalType: string) => { modalType: string };
		setEntityName: (entityName: string) => { entityName: string };
		setRecord: (record: ManageFieldsNS.EntityDefinition) => { record: ManageFieldsNS.EntityDefinition };
		setDefinition: (definition: ManageFieldsNS.EntityDefinition[]) => {
			definition: ManageFieldsNS.EntityDefinition[];
		};
		setOriginalDefinition: (originalDefinition: ManageFieldsNS.EntityDefinition[]) => {
			originalDefinition: ManageFieldsNS.EntityDefinition[];
		};
		setIsLoading: (isLoading: boolean) => { isLoading: boolean };
		setIsError: (isError: boolean) => { isError: boolean };
	}
}

type LogicType = MakeLogicType<ManageFieldLogicType.Value, ManageFieldLogicType.Action, unknown>;

const logic = kea<LogicType>({
	path: ['manage-field'],

	defaults: {
		modalType: '',
		entityName: _.first(_.keys(ENTITY)),
		record: {},
		isLoading: true,
		isError: false,
		definition: [],
		originalDefinition: [],
		isEdited: false,
	},

	events: ({ actions, values }) => ({
		afterMount: () => {
			actions.setEntityName(values.entityName);
		},
	}),

	actions: {
		resetForm: true,
		setApiError: true,
		setModalType: (modalType: string) => ({ modalType }),
		setDefintion: (definition: any) => ({ definition }),
		setEntityName: (entityName: string) => ({ entityName }),
		setRecord: (record: ManageFieldsNS.EntityDefinition) => ({ record }),
		setIsLoading: (isLoading: boolean) => ({ isLoading }),
		setIsError: (isError: boolean) => ({ isError }),
		setData: (data: ManageFieldsNS.EntityDefinition) => ({ data }),
		setDefinition: (definition: ManageFieldsNS.EntityDefinition[]) => ({ definition }),
		setOriginalDefinition: (originalDefinition: ManageFieldsNS.EntityDefinition[]) => ({ originalDefinition }),
	},

	listeners: ({ actions }) => ({
		setEntityName: async ({ entityName }, breakpoint) => {
			try {
				const { data } = await client.EntityDefinitionApi.getEntityDefinition(undefined, entityName, false);
				breakpoint();
				actions.setData(data);
			} catch (error) {
				if (!isBreakpoint(error as Error)) {
					actions.setApiError();
				}
			}
		},
	}),

	selectors: {
		isEdited: [
			(selectors) => [selectors.definition, selectors.originalDefinition],
			(definition: ManageFieldsNS.EntityDefinition[], originalDefinition: ManageFieldsNS.EntityDefinition[]) => {
				return _.isEqual(definition, originalDefinition);
			},
		],
	},

	reducers: ({ defaults }) => ({
		modalType: {
			setModalType: (__, { modalType }) => modalType,
			resetForm: () => defaults.modalType,
		},
		entityName: {
			setEntityName: (__, { entityName }) => entityName,
		},

		definition: {
			setDefinition: (__, { definition }) => definition,
			setData: (__, { data }) => data,
		},
		originalDefinition: {
			setOriginalDefinition: (__, { originalDefinition }) => originalDefinition,
			setData: (__, { data }) => data,
		},
		record: { setRecord: (__, { record }) => record, resetForm: () => defaults.record },
		isLoading: {
			setIsLoading: (__, { isLoading }) => isLoading,
			setData: () => false,
			setEntityName: () => true,
			setApiError: () => false,
		},
		isError: {
			setIsError: (__, { isError }) => isError,
			setApiError: () => true,
		},
	}),
});

export default logic;
