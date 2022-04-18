/**
 * @author Sanjay <sanjay.krishnamurthy@314ecorp.com>
 * @description useUpdateMetadata
 */

import { useMutation, UseMutationResult } from 'react-query';
import api from 'client/RequestClient';

const useUpdateMetadata = (): UseMutationResult<any, unknown, any, unknown> => {
	return useMutation(
		async ({ name, description, document_id }) => {
			const data = await api.documentApi.updateMetadata({ name, description, document_id });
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
