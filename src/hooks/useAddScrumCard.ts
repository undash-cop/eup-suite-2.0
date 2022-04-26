import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';

interface IVariable {
	payload: TScrumBoard;
}

const useAddScrumCard = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	return useMutation(
		async ({ payload }) => {
			const { data } = await api.ScrumBoardApi.addScrumBoard(payload);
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

export default useAddScrumCard;
