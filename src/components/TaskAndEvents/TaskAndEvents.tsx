/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Task And Events component
 */

import React from 'react';
import { Calendar, Space, Alert } from 'antd';
import moment from 'moment';

class TaskAndEvents extends React.Component<unknown, any> {
	constructor(props: unknown) {
		super(props);
		this.state = {
			value: moment(),
			selectedValue: moment(),
		};
	}
	onSelect = (value: Moment) => {
		this.setState({
			value,
			selectedValue: value,
		});
	};

	onPanelChange = (value: Moment) => {
		this.setState({ value });
	};
	render() {
		const { value, selectedValue } = this.state;

		return (
			<Space direction='vertical'>
				<Alert message={`You selected date: ${selectedValue && selectedValue.format('YYYY-MM-DD')}`} />
				<Calendar value={value} onSelect={this.onSelect} onPanelChange={this.onPanelChange} />
			</Space>
		);
	}
}

export default TaskAndEvents;
