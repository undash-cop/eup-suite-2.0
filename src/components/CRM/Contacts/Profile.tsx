/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contact profile component
 */

import React from 'react';
import { Space, Tooltip } from 'antd';
import { LinkedinFilled, TwitterSquareFilled, BankOutlined } from '@ant-design/icons';

// import ContactAccounts from './ContactAccounts';
import EntityFields from 'app-ui/components/Widget/EntityDescription';

import { ENTITY } from 'app-ui/utils/constants';
// import { IContactAccountRelation } from 'hooks/useAccountsByContact';

interface IProps {
	data?: Contact;
	accountId?: number;
	accounts?: any;
	isFetching: boolean;
	isLoading: boolean;
	onAccountIdChange: (id: number) => void;
}

const Profile: React.FC<IProps> = (props) => {
	const { data } = props;

	const extra = (
		<Space>
			{data?.linkedinurl && (
				<a href={data?.linkedinurl}>
					<LinkedinFilled style={{ fontSize: 20, color: 'var(--var-linkedin-color)' }} />
				</a>
			)}
			{data?.twitterhandle && (
				<a href={data?.twitterhandle}>
					<TwitterSquareFilled style={{ fontSize: 20, color: 'var(--var-twitter-color)' }} />
				</a>
			)}
		</Space>
	);

	return (
		<div className={'eup-profile-panel'}>
			<div>{extra}</div>
			<div>
				<Space align='center' style={{ marginBottom: '16px' }}>
					<Tooltip title='Company'>
						<BankOutlined />
					</Tooltip>
					{/* <ContactAccounts
						data={accounts}
						accountId={accountId}
						isFetching={isFetching}
						isLoading={isLoading}
						onAccountIdChange={onAccountIdChange}
					/> */}
				</Space>
			</div>
			<div>
				<EntityFields entity={ENTITY.contact.name} data={data} />
			</div>
		</div>
	);
};

export default Profile;
