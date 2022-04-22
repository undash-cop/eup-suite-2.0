/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Development Tests And Bugs component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class TestsAndBugs extends React.Component<any, any> {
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

export default TestsAndBugs;
