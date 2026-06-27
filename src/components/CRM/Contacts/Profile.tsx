/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Contact profile sidebar
 */

import React from 'react';
import _ from 'lodash';
import { Avatar, Space, Tag } from 'antd';
import { LinkedinOutlined, TwitterOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

import EntityFields from 'app-ui/components/Widget/EntityDescription';
import { ENTITY } from 'app-ui/utils/constants';

interface IProps {
	data?: Contact;
	accountId?: number;
	accounts?: any;
	isFetching: boolean;
	isLoading: boolean;
	onAccountIdChange: (id: number) => void;
}

const getInitials = (contact?: Contact) => {
	const name = contact?.fullname || `${contact?.firstname ?? ''} ${contact?.lastname ?? ''}`.trim();
	return _.join(
		_.map(_.split(name, ' ').slice(0, 2), (part) => _.upperCase(part[0])),
		'',
	);
};

const Profile: React.FC<IProps> = ({ data }) => {
	const companyName = _.get(data, 'company.name');
	const initials = getInitials(data);

	return (
		<div className='eup-contact-profile'>
			<div className='eup-contact-profile__header'>
				<Avatar size={64} className='eup-contact-profile__avatar'>
					{initials || '?'}
				</Avatar>
				<div className='eup-contact-profile__identity'>
					<h2>{data?.fullname || 'Contact'}</h2>
					{data?.jobtitle ? <p className='eup-contact-profile__title'>{data.jobtitle}</p> : null}
					{companyName ? <p className='eup-contact-profile__company'>{companyName}</p> : null}
					{data?.status ? <Tag className='eup-contacts-status'>{data.status}</Tag> : null}
				</div>
			</div>

			{(data?.email1 || data?.phone1 || data?.linkedinurl || data?.twitterhandle) && (
				<div className='eup-contact-profile__quick'>
					{data?.email1 ? (
						<a href={`mailto:${data.email1}`} className='eup-contact-profile__link'>
							<MailOutlined /> {data.email1}
						</a>
					) : null}
					{data?.phone1 ? (
						<a href={`tel:${data.phone1}`} className='eup-contact-profile__link'>
							<PhoneOutlined /> {data.phone1}
						</a>
					) : null}
					{(data?.linkedinurl || data?.twitterhandle) && (
						<Space size='middle' className='eup-contact-profile__social'>
							{data?.linkedinurl ? (
								<a href={data.linkedinurl} target='_blank' rel='noreferrer' aria-label='LinkedIn'>
									<LinkedinOutlined />
								</a>
							) : null}
							{data?.twitterhandle ? (
								<a href={data.twitterhandle} target='_blank' rel='noreferrer' aria-label='Twitter'>
									<TwitterOutlined />
								</a>
							) : null}
						</Space>
					)}
				</div>
			)}

			<div className='eup-contact-profile__fields'>
				<EntityFields entity={ENTITY.contact.name} data={data} />
			</div>
		</div>
	);
};

export default Profile;
