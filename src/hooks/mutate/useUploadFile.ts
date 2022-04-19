/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description useUploadFile
 */

import { useMutation, UseMutationResult } from 'react-query';
import api from 'client/index';

const useUploadFile = (): UseMutationResult<any, unknown, any, unknown> => {
	return useMutation(
		async ({ file }) => {
			const data = await api.OrganizationApi.addOrganization(file);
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
