/**
 * @author Sanjay <sanjay.krishnamurthy@undash-cop.com>
 * @description useUploadFile
 */

import { useMutation, UseMutationResult } from 'react-query';
import api from 'client/RequestClient';

const useUploadFile = (): UseMutationResult<any, unknown, any, unknown> => {
	return useMutation(
		async ({ file }) => {
			const data = await api.usersApi.addUser(file);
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
