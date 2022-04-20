import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';

interface IVariable {
	name: string;
}

const useCreateGroup = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	return useMutation(
		async ({ name }) => {
			const { data } = await api.SettingsApi.updateSettings('integration', { name }, 'teams');
			return data;
		},
		{
			onSuccess: () => {
				EventBus.publish(Events.Success, Messages.Success);
			},
			onError: (error) => {
				EventBus.publish(Events.Error, error);
			},
		},
	);
};

export default useCreateGroup;
