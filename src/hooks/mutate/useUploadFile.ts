/**
 * @author Sanjay <sanjay.krishnamurthy@314ecorp.com>
 * @description useUploadFile
 */

import { useMutation, UseMutationResult } from 'react-query';
import api from 'client/RequestClient';

const useUploadFile = (): UseMutationResult<any, unknown, any, unknown> => {
	return useMutation(
		async ({ file }) => {
			const data = await api.documentApi.uploadFile(file);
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

export default useUploadFile;
