/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description  renders the Mailbox Inbox component
 */

import React from 'react';
import { Space } from 'antd';

class Inbox extends React.Component<any, any> {
	constructor(props: any) {
		super(props);
	}

	render() {
		return <Space direction='vertical'></Space>;
	}
}

export default Inbox;
