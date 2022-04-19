import { useMutation, UseMutationResult, useQueryClient } from 'react-query';

import EventBus, { Events, Messages } from 'app-ui/utils/EventBus';
import api from 'client/index';
import { CACHE_KEY_ORGANIZATION } from 'hooks/useOrganization';

interface IVariables {
	id?: number;
	values: Partial<Organization>;
}

const useUpdateOrganization = (): UseMutationResult<unknown, unknown, IVariables, unknown> => {
	const queryClient = useQueryClient();

	return useMutation(
		async ({ id, values }) => {
			if (!id) {
				throw 'Organization id is required to update the details but not found';
			}

			const { data } = await api.OrganizationApi.updateOrganization(values);
			return data;
		},
		{
			onSuccess: () => {
				EventBus.publish(Events.Success, Messages.Success);
				void queryClient.invalidateQueries(CACHE_KEY_ORGANIZATION);
			},
			onError: () => {
				EventBus.publish(Events.Error, Messages.Error);
			},
		},
	);
};

export default useUpdateOrganization;
