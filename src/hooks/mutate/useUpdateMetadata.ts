/**
 * @author Sanjay <sanjay.krishnamurthy@undash-cop.com>
 * @description useUpdateMetadata
 */

import { useMutation, UseMutationResult } from 'react-query';
import api from 'client/index';

const useUpdateMetadata = (): UseMutationResult<any, unknown, any, unknown> => {
	return useMutation(
		async ({ name, description, document_id }) => {
			const data = await api.OrganizationApi.updateOrganization({ name, description, document_id });
			return data;
		},
		{
			onSuccess: () => {
				console.log('success');
			},
			onError: () => {
				console.log('error');
			},
		},
	);
};

export default useUpdateMetadata;
