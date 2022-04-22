/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Help Center Call Center component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class CallCenter extends React.Component<any, any> {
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

export default CallCenter;
