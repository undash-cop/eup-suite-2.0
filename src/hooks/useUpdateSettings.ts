import { useMutation, UseMutationResult } from 'react-query';

import Environment from 'utils/Environment';
import EventBus, { Events, Messages } from 'utils/EventBus';
import client from 'client/index';

interface IVariable {
	payload: Record<string, any>;
	path?: string;
}

const useUpdateSettings = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	return useMutation<unknown, unknown, IVariable, unknown>(
		async ({ payload, path }) => {
			const { data } = await client.SettingsApi.updateSettings(Environment.getEnvironment(), payload, path);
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

export default useUpdateSettings;
