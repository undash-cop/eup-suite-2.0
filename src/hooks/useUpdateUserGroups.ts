import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';

interface IVariables {
	email: string;
	firstName: string;
	payload?: string[];
}

const useUpdateUserGroups = (): UseMutationResult<unknown, unknown, IVariables, unknown> => {
	return useMutation(
		async ({ payload }) => {
			const { data } = await api.SettingsApi.updateSettings('integration', { payload }, 'teams.user');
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

export default useUpdateUserGroups;
