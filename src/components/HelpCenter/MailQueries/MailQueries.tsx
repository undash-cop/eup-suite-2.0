/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Help Center Mail Queries component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class MailQueries extends React.Component<any, any> {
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

export default MailQueries;
