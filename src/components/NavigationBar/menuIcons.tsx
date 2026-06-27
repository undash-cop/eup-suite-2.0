import React from 'react';
import {
	HomeOutlined,
	AimOutlined,
	BankOutlined,
	BlockOutlined,
	CarryOutOutlined,
	ClusterOutlined,
	CodeOutlined,
	PartitionOutlined,
	SafetyCertificateOutlined,
	ScheduleOutlined,
	SettingOutlined,
	SnippetsOutlined,
	TeamOutlined,
	UserOutlined,
} from '@ant-design/icons';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
	home: HomeOutlined,
	schedule: ScheduleOutlined,
	aim: AimOutlined,
	user: UserOutlined,
	User: UserOutlined,
	Cluster: ClusterOutlined,
	Block: BlockOutlined,
	CarryOut: CarryOutOutlined,
	code: CodeOutlined,
	snippets: SnippetsOutlined,
	SafetyCertificate: SafetyCertificateOutlined,
	bank: BankOutlined,
	team: TeamOutlined,
	partition: PartitionOutlined,
	setting: SettingOutlined,
};

export const getMenuIcon = (type: string): React.ReactNode => {
	const IconComponent = ICON_MAP[type] ?? UserOutlined;
	return <IconComponent />;
};
