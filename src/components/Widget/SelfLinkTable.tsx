/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Self link table
 */

import React, { PropsWithChildren } from 'react';
import _ from 'lodash';
import { Button, Tooltip } from 'antd';
import { ExpandOutlined } from '@ant-design/icons';
import { generatePath, Link, useNavigate } from 'react-router-dom';

import EventBus from 'utils/EventBus';
import { ENTITY } from 'utils/constants';
import { getBaseUrl } from 'utils/url';

interface IProps {
	entity: string;
	entityId?: number | null;
	detailViewVisibility?: boolean;
}

const basename = getBaseUrl();
const linkstyles = { overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: '28px' };

const SelfLinkTable: React.FC<PropsWithChildren<IProps>> = (props) => {
	const { entity, entityId, children, detailViewVisibility } = props;

	const isModal = false;
	const navigate = useNavigate();

	const entityURL = _.get(ENTITY, [entity, 'url']);
	const url = entityURL && entityId ? generatePath(entityURL, { id: String(entityId) }) : null;

	if (url && `${basename}${url}` !== window.location.pathname) {
		const handlePreviewClick = () => {
			EventBus.publish(_.get(ENTITY, [entity, 'events', 'preview']), {
				id: entityId,
				entity,
			});
		};

		const redirectToRecord = (e: any) => {
			e.stopPropagation();
			navigate(url);
		};

		if (!detailViewVisibility) {
			if (isModal) {
				return <>{children}</>;
			}

			return (
				<Tooltip title={children} mouseEnterDelay={1}>
					<a style={linkstyles} onClick={redirectToRecord}>
						{children}
					</a>
				</Tooltip>
			);
		}

		if (isModal) {
			return (
				<div style={{ display: 'flex', alignItems: 'center' }}>
					<div style={linkstyles}>{children}</div>
					<Tooltip mouseEnterDelay={1} title='Detail View'>
						<a
							href={`${basename}${url}`}
							className='detail-view-hover-only'
							target='_blank'
							rel='noopener noreferrer'
						>
							<Button type='text' shape='circle'>
								<ExpandOutlined />
							</Button>
						</a>
					</Tooltip>
				</div>
			);
		}

		return (
			<div style={{ display: 'flex', alignItems: 'center' }}>
				<Tooltip title={children} mouseEnterDelay={1}>
					<a style={linkstyles} onClick={handlePreviewClick}>
						{children}
					</a>
				</Tooltip>
				<Tooltip mouseEnterDelay={1} title='Detail View'>
					<Link to={url} className='detail-view-hover-only'>
						<Button type='text' shape='circle'>
							<ExpandOutlined />
						</Button>
					</Link>
				</Tooltip>
			</div>
		);
	}

	return <>{children}</>;
};

export default SelfLinkTable;
