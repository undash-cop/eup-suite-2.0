/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Mailbox Templates component
 */

import React from 'react';
import { Space, Empty } from 'antd';

class Templates extends React.Component<any, any> {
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

export default Templates;
