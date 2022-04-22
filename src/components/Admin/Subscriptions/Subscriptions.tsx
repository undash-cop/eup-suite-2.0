/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Administration Subscriptions component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class Subscriptions extends React.Component<any, any> {
	constructor(props: any) {
		super(props);
	}

	render() {
		return (
			<Space direction='vertical'>
				<Empty />
			</Space>
		);
	}
}

export default Subscriptions;
