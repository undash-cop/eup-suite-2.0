/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Scrum Board component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class ScrumBoard extends React.Component<any, any> {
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

export default ScrumBoard;
