/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Self Link
 */

import React, { PropsWithChildren } from 'react';
import _ from 'lodash';
import { Link, generatePath } from 'react-router-dom';

import EventBus from 'utils/EventBus';
import { ENTITY } from 'utils/constants';
import { getBasename } from 'utils/url';

interface IProps {
	entity: string;
	entityId?: number;
	showOnlyPreview?: boolean;
}

let basename = getBasename();
basename = basename === '/' ? '' : basename;

const SelfLink: React.FC<PropsWithChildren<IProps>> = (props) => {
	const { entity, entityId, showOnlyPreview, children } = props;

	const isModal = false;

	const hasRole = true;
	const entityURL = _.get(ENTITY, [entity, 'url']);

	const handlePreviewClick = () => {
		EventBus.publish(_.get(ENTITY, [entity, 'events', 'preview']), {
			id: entityId,
			entity,
		});
	};

	const url = entityURL && entityId ? generatePath(entityURL, { id: String(entityId) }) : null;

	if (isModal) {
		return (
			<a href={`${basename}${url}`} target='_blank' rel='noopener noreferrer'>
				{children}
			</a>
		);
	}

	if (showOnlyPreview && hasRole) {
		return <a onClick={handlePreviewClick}>{children}</a>;
	}

	if (url && `${basename}${url}` !== window.location.pathname && hasRole) {
		return <Link to={url}>{children}</Link>;
	}

	return <>{children}</>;
};

export default SelfLink;
