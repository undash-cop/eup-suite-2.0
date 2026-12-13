import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ApiError } from '@/lib/api';

export function useSafeQuery<T>(key: string[], loader: () => Promise<T>, fallback: T) {
	return useQuery({
		queryKey: key,
		queryFn: async () => {
			try {
				return await loader();
			} catch (err) {
				if (err instanceof ApiError) return fallback;
				throw err;
			}
		},
	});
}

export function useInvalidate() {
	const qc = useQueryClient();
	return (...keys: string[]) => {
		for (const key of keys) {
			void qc.invalidateQueries({ queryKey: [key] });
		}
	};
}

export function useApiMutation<TArgs, TResult>(
	fn: (args: TArgs) => Promise<TResult>,
	invalidateKeys: string[],
) {
	const invalidate = useInvalidate();
	return useMutation({
		mutationFn: fn,
		onSuccess: () => invalidate(...invalidateKeys),
	});
}
