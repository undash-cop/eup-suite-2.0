/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contact middle component
 */

import React from 'react';
import _ from 'lodash';
import classNames from 'classnames';
import { Tabs, Card } from 'antd';

import Activities from 'components/CRM/Activities/Activities';
import EditHistory from 'components/CRM/EditHistory/EditHistory';
import EventBus from 'utils/EventBus';
import Tab from 'components/Widget/Tab';
import WorkHistory from './WorkHistory';
import useContactSummary from 'hooks/useContactSummary';
import { CORE_ENTITY, ENTITY } from 'utils/constants';

interface IProps {
	mode?: 'preview';
	data: Contact;
	accountId?: number;
	accounts?: any[];
}

const tabs = {
	activities: {
		key: 'activities',
		name: 'Activities',
	},
	workHistory: {
		key: 'workHistory',
		name: 'Work History',
	},
	editHistory: {
		key: 'edit-history',
		name: 'Edit History',
	},
};

const Summary: React.FC<IProps> = (props) => {
	const { mode, data, accountId, accounts } = props;

	const { data: summary } = useContactSummary(data.id, accountId);

	const handleAdd = () => {
		const relatedTo = data ? [{ id: data?.id, name: data?.fullname, entity: ENTITY.contact.name }] : [];

		EventBus.publish(CORE_ENTITY.activities.events.add, { relatedTo });
	};

	const previewMode = false;

	return (
		<Card bordered={false} className={classNames({ 'summary-tabs': previewMode })}>
			<Tabs>
				<Tabs.TabPane
					key={tabs.activities.key}
					tab={<Tab title={tabs.activities.name} count={summary?.activities} />}
				>
					<Activities
						mode={mode}
						entity={'contact'}
						record={{ id: data?.id, name: data?.fullname }}
						accountId={accountId}
						accounts={accounts}
						onAdd={handleAdd}
					/>
				</Tabs.TabPane>
				<Tabs.TabPane
					key={tabs.workHistory.key}
					tab={<Tab title={tabs.workHistory.name} count={_.size(accounts)} />}
				>
					<WorkHistory contactId={data?.id} />
				</Tabs.TabPane>
				<Tabs.TabPane key={tabs.editHistory.key} tab={<Tab title={tabs.editHistory.name} />}>
					<EditHistory entityId={data?.id} entityName={ENTITY.contact.name} mode={mode} />
				</Tabs.TabPane>
			</Tabs>
		</Card>
	);
};

export default Summary;
