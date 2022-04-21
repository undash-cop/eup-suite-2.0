import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';

interface IVariables {
	id: number;
	payload: Partial<Users>;
}

const useUpdateUserInfo = (): UseMutationResult<unknown, unknown, IVariables, unknown> => {
	return useMutation(
		async ({ id, payload }) => {
			const { data } = await api.UsersApi.updateUsers(id, payload);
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

export default useUpdateUserInfo;
