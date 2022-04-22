/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Help Center Surveys component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class Surveys extends React.Component<any, any> {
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

export default Surveys;
