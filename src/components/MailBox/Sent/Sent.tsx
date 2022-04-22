/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Mailbox Sent component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class Sent extends React.Component<any, any> {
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

export default Sent;
