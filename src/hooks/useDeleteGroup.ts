import { useMutation, useQueryClient, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';
import { CACHE_KEY_GROUPS } from './useGroups';

interface IVariable {
	id?: string;
	name?: string;
}

const useDeleteGroup = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	const queryClient = useQueryClient();

	return useMutation(
		async ({ id, name }) => {
			const { data } = await api.SettingsApi.updateSettings('integration', { id, name }, 'teams');
			return data;
		},
		{
			onSuccess: () => {
				EventBus.publish(Events.Success, Messages.Success);
				void queryClient.invalidateQueries(CACHE_KEY_GROUPS);
			},
			onError: () => {
				EventBus.publish(Events.Error, Messages.Error);
			},
		},
	);
};

export default useDeleteGroup;
