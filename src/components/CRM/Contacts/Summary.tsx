/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contact summary tabs — activities, work history, audit
 */

import React from 'react';
import _ from 'lodash';
import { Tabs } from 'antd';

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

const Summary: React.FC<IProps> = ({ mode, data, accountId, accounts }) => {
	const { data: summary } = useContactSummary(data.id, accountId);

	const handleAdd = () => {
		const relatedTo = data ? [{ id: data?.id, name: data?.fullname, entity: ENTITY.contact.name }] : [];
		EventBus.publish(CORE_ENTITY.activities.events.add, { relatedTo });
	};

	return (
		<Tabs
			className='eup-admin-tabs eup-contact-tabs'
			defaultActiveKey='activities'
			items={[
				{
					key: 'activities',
					label: <Tab title='Activities' count={summary?.activities} />,
					children: (
						<Activities
							mode={mode}
							entity='contact'
							record={{ id: data?.id, name: data?.fullname }}
							accountId={accountId}
							accounts={accounts}
							onAdd={handleAdd}
						/>
					),
				},
				{
					key: 'workHistory',
					label: <Tab title='Work history' count={_.size(accounts)} />,
					children: <WorkHistory contactId={data?.id} />,
				},
				{
					key: 'edit-history',
					label: <Tab title='Edit history' />,
					children: <EditHistory entityId={data?.id} entityName={ENTITY.contact.name} mode={mode} />,
				},
			]}
		/>
	);
};

export default Summary;
