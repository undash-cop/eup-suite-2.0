import { useMutation, useQueryClient, UseMutationResult } from 'react-query';

import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';
import _ from 'lodash';
import { CACHE_KEY_GROUPS } from './useGroups';

interface IVariable {
	email: string;
	teamNames: string[];
	firstName?: string;
	lastName?: string;
}

const useAddNewUserToGroups = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	const queryClient = useQueryClient();

	return useMutation(
		async ({ email, teamNames, firstName, lastName }) => {
			if (!firstName) throw 'first name is required';
			const { data } = await api.UsersApi.addUser({
				email,
				firstname: firstName,
				lastname: lastName,
				jobtitle: _.join(teamNames),
				status: 'Pending',
				keycloakhandle: '',
			});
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

export default useAddNewUserToGroups;
