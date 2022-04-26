import { useMutation, useQueryClient, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';
import { CACHE_KEY_SCRUM_BOARD } from './useScrumBoard';

interface IVariable {
	id: number;
}

const useDeleteGroup = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	const queryClient = useQueryClient();

	return useMutation(
		async ({ id }) => {
			const { data } = await api.ScrumBoardApi.deleteScrumBoard([id]);
			return data;
		},
		{
			onSuccess: () => {
				EventBus.publish(Events.Success, Messages.Success);
				void queryClient.invalidateQueries(CACHE_KEY_SCRUM_BOARD);
			},
			onError: () => {
				EventBus.publish(Events.Error, Messages.Error);
			},
		},
	);
};

export default useDeleteGroup;
