import React from 'react';
import { Link } from 'react-router-dom';

export interface AdminBreadcrumbItem {
	label: string;
	to?: string;
}

interface AdminBreadcrumbProps {
	items: AdminBreadcrumbItem[];
}

const AdminBreadcrumb: React.FC<AdminBreadcrumbProps> = ({ items }) => (
	<nav className='eup-admin-breadcrumb' aria-label='Breadcrumb'>
		{items.map((item, index) => {
			const isLast = index === items.length - 1;
			return (
				<span key={`${item.label}-${index}`} className='eup-admin-breadcrumb__segment'>
					{index > 0 ? <span className='eup-admin-breadcrumb__sep'>/</span> : null}
					{item.to && !isLast ? (
						<Link to={item.to}>{item.label}</Link>
					) : (
						<span className={isLast ? 'eup-admin-breadcrumb__current' : undefined}>{item.label}</span>
					)}
				</span>
			);
		})}
	</nav>
);

export default AdminBreadcrumb;
