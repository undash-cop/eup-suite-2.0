import React from 'react';
import AntButton, { ButtonProps } from 'antd/lib/button';
import { Tooltip } from 'antd';
import { FileDownload } from '@styled-icons/material-outlined/FileDownload';
import { PublishedWithChanges } from '@styled-icons/material/PublishedWithChanges';
import { Unpublished } from '@styled-icons/material-outlined/Unpublished';
import { ShareAlt } from '@styled-icons/boxicons-regular/ShareAlt';
import { EditAlt } from '@styled-icons/boxicons-regular/EditAlt';
import { DeleteBin6 } from '@styled-icons/remix-line/DeleteBin6';
import { Export as FileExport } from '@styled-icons/entypo/Export';
import { Reset as ResetIcon } from '@styled-icons/boxicons-regular/Reset';
import { useValues } from 'kea';
import appLogic from 'app-ui/logic/AppLogic';
import { ANTD_ICON_BTN_CLASS } from 'app-ui/utils/constants';
import { ControlOutlined } from '@ant-design/icons';

interface IButtonProps extends ButtonProps {
	iconSize?: number;
	ref?: any;
}

/**
 * Delete
 *
 * @param props
 */
const Delete = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const disableTooltip = props.disabled;
	const { primaryColor } = useValues(appLogic);

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<DeleteBin6 size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Rearrange = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);

	return (
		<Tooltip title={title}>
			<AntButton onClick={onClick} {...restProps} style={{ fontSize: 18, color: primaryColor }}>
				<ControlOutlined size={iconSize} color={primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Edit = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<EditAlt size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Download = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<FileDownload size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Reset = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<ResetIcon size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Share = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<ShareAlt size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Publish = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<PublishedWithChanges size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Unpublish = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<Unpublished size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const Export = (props: IButtonProps) => {
	const { title, onClick, iconSize, ...restProps } = props;
	const { primaryColor } = useValues(appLogic);
	const disableTooltip = props.disabled;

	return (
		<Tooltip title={title} visible={disableTooltip ? false : undefined}>
			<AntButton onClick={onClick} {...restProps}>
				<FileExport size={iconSize} color={disableTooltip ? undefined : primaryColor} />
			</AntButton>
		</Tooltip>
	);
};

const commonProps: IButtonProps = {
	iconSize: 18,
	shape: 'circle',
	type: 'text',
	className: ANTD_ICON_BTN_CLASS,
};

Delete.defaultProps = {
	...commonProps,
	title: 'Delete',
};

Rearrange.defaultProps = {
	...commonProps,
	title: 'Rearrange',
};

Edit.defaultProps = {
	...commonProps,
	title: 'Edit',
};

Download.defaultProps = {
	...commonProps,
	title: 'Download',
};

Share.defaultProps = {
	...commonProps,
	title: 'Share',
};

Reset.defaultProps = {
	...commonProps,
	title: 'Reset',
};

Publish.defaultProps = {
	...commonProps,
	title: 'Publish',
};

Unpublish.defaultProps = {
	...commonProps,
	title: 'Unpublish',
};

Export.defaultProps = {
	...commonProps,
	title: 'Export',
};

/** Buttons */
class Buttons extends React.PureComponent<IButtonProps> {
	/** Delete Button */
	static Delete = Delete;
	/** Edit */
	static Edit = Edit;
	/** Download */
	static Download = Download;
	/** Reset */
	static Reset = Reset;
	/** Share */
	static Share = Share;
	/** Publish */
	static Publish = Publish;
	/** Unpublish */
	static Unpublish = Unpublish;
	/** Export */
	static Export = Export;
	/** Rearrange */
	static Rearrange = Rearrange;

	/** Render */
	render(): JSX.Element {
		const { children, ...props } = this.props;
		return <AntButton {...props}>{children}</AntButton>;
	}
}

export default Buttons;
