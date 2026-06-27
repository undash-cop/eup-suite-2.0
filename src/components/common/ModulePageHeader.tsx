import React from 'react';
import PageHeader from 'app-ui/lib/antd/PageHeader';

import AdminBreadcrumb, { AdminBreadcrumbItem } from './AdminBreadcrumb';
import ModuleShell from './ModuleShell';

interface ModulePageHeaderProps {
	title: React.ReactNode;
	subTitle?: React.ReactNode;
	breadcrumb?: AdminBreadcrumbItem[];
	shellClassName?: string;
	children: React.ReactNode;
}

const ModulePageHeader: React.FC<ModulePageHeaderProps> = ({
	title,
	subTitle,
	breadcrumb,
	shellClassName,
	children,
}) => (
	<PageHeader title={title} subTitle={subTitle}>
		{breadcrumb?.length ? <AdminBreadcrumb items={breadcrumb} /> : null}
		<ModuleShell className={shellClassName}>{children}</ModuleShell>
	</PageHeader>
);

export default ModulePageHeader;
