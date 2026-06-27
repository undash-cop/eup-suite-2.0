import React from 'react';
import classNames from 'classnames';

interface ModuleShellProps {
	children: React.ReactNode;
	className?: string;
}

const ModuleShell: React.FC<ModuleShellProps> = ({ children, className }) => (
	<div className={classNames('eup-module', className)}>{children}</div>
);

export default ModuleShell;
