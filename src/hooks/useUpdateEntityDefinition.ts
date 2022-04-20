import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';
import { EntityDefinition } from 'client/api/Models/entity-definition';

const useUpdateEntityDefinition = (): UseMutationResult<unknown, unknown, EntityDefinition[], unknown> => {
	return useMutation(
		async (entityDefinitions) => {
			const { data } = await api.EntityDefinitionApi.updateEntityDefinition(entityDefinitions);
			return data;
		},
		{
			onSuccess: () => {
				EventBus.publish(Events.Success, Messages.Success);
			},
			onError: () => {
				EventBus.publish(Events.Error, Messages.Error);
			},
		},
	);
};

export default useUpdateEntityDefinition;
