import { useMutation, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import client from 'app-ui/client/index';
import type { Forms } from 'client/api/Models/forms';

interface IVariables {
	formId: number;
	payload: Partial<Forms>;
}

const useUpdateForm = (): UseMutationResult<unknown, unknown, IVariables, unknown> => {
	return useMutation(
		async ({ formId, payload }) => {
			if (!formId) {
				throw new Error('form_id is required to update a form');
			}
			const { data } = await client.FormsApi.updateForms(formId, payload);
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

export default useUpdateForm;
