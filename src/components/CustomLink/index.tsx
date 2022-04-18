/**
 * @author Lakkanna Walikar <lakkanna.walikar@undash-cop.com>
 * @description Custom Link component to prefix basepath for to
 */

import React from 'react';
import { Link, LinkProps } from 'react-router-dom';
import { getBasePath } from 'app-ui/utils/generatePageRoutes';

/**
 * CustomLink to prefix basepath for to
 *
 * @param props
 */
function CustomLink(props: LinkProps & React.RefAttributes<HTMLAnchorElement>): ReturnType<typeof Link> {
	const { to, children, ...restProps } = props;
	return (
		<Link {...restProps} to={`${getBasePath()}${to}`}>
			{children}
		</Link>
	);
}

export default CustomLink;
