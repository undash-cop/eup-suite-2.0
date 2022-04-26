import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';

interface IVariables {
	id: number;
	payload: any;
}

const useUpdateScrumCard = (): UseMutationResult<unknown, unknown, IVariables, unknown> => {
	return useMutation(
		async ({ id, payload }) => {
			const { data } = await api.ScrumBoardApi.updateScrumBoard(id, payload);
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

export default useUpdateScrumCard;
