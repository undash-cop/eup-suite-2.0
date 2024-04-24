import { useMutation, UseMutationResult } from 'react-query';
import _ from 'lodash';
import EventBus, { Events, Messages } from 'utils/EventBus';
import api from 'client/index';
import { Task } from 'app-ui/client/api';

interface IVariable {
	payload: Task;
}

const useAddTask = (): UseMutationResult<unknown, unknown, IVariable, unknown> => {
	return useMutation(
		async ({ payload }) => {
			payload.attendees = _.join(payload.attendees, ',');
			const { data } = await api.TaskApi.addTask(payload);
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

export default useAddTask;
