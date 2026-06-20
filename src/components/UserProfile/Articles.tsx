import React, { createElement, useState } from 'react';
import { Avatar, List, Tooltip } from 'antd';
import { DislikeOutlined, LikeOutlined, DislikeFilled, LikeFilled } from '@ant-design/icons';
import moment from 'moment';

interface CommentProps {
	actions?: React.ReactNode[];
	author?: React.ReactNode;
	avatar?: React.ReactNode;
	content?: React.ReactNode;
	datetime?: React.ReactNode;
}

const Comment: React.FC<CommentProps> = ({ actions, author, avatar, content, datetime }) => (
	<div className='ant-comment'>
		<div className='ant-comment-inner'>
			<div className='ant-comment-avatar'>{typeof avatar === 'string' ? <Avatar src={avatar} /> : avatar}</div>
			<div className='ant-comment-content'>
				<div className='ant-comment-content-author'>
					<span className='ant-comment-content-author-name'>{author}</span>
					<span className='ant-comment-content-author-time'>{datetime}</span>
				</div>
				<div className='ant-comment-content-detail'>{content}</div>
				{actions ? <ul className='ant-comment-actions'>{actions}</ul> : null}
			</div>
		</div>
	</div>
);

const Activities: React.FC = () => {
	const [likes, setLikes] = useState(0);
	const [dislikes, setDislikes] = useState(0);
	const [action, setAction] = useState('');

	const like = () => {
		setLikes(1);
		setDislikes(0);
		setAction('liked');
	};

	const dislike = () => {
		setLikes(0);
		setDislikes(1);
		setAction('disliked');
	};

	const actions = [
		<Tooltip key='comment-basic-like' title='Like'>
			<span onClick={like}>
				{createElement(action === 'liked' ? LikeFilled : LikeOutlined)}
				<span className='comment-action'>{likes}</span>
			</span>
		</Tooltip>,
		<Tooltip key='comment-basic-dislike' title='Dislike'>
			<span onClick={dislike}>
				{React.createElement(action === 'disliked' ? DislikeFilled : DislikeOutlined)}
				<span className='comment-action'>{dislikes}</span>
			</span>
		</Tooltip>,
		<span key='comment-basic-reply-to'>Reply to</span>,
	];

	const data = [
		{
			actions: actions,
			author: 'Han Solo',
			avatar: 'https://joeschmoe.io/api/v1/random',
			content: (
				<p>
					We supply a series of design principles, practical patterns and high quality design resources
					(Sketch and Axure), to help people create their product prototypes beautifully and efficiently.
				</p>
			),
			datetime: (
				<Tooltip title={moment().subtract(1, 'days').format('YYYY-MM-DD HH:mm:ss')}>
					<span>{moment().subtract(1, 'days').fromNow()}</span>
				</Tooltip>
			),
		},
		{
			actions: actions,
			author: 'Han Solo',
			avatar: 'https://joeschmoe.io/api/v1/random',
			content: (
				<p>
					We supply a series of design principles, practical patterns and high quality design resources
					(Sketch and Axure), to help people create their product prototypes beautifully and efficiently.
				</p>
			),
			datetime: (
				<Tooltip title={moment().subtract(2, 'days').format('YYYY-MM-DD HH:mm:ss')}>
					<span>{moment().subtract(2, 'days').fromNow()}</span>
				</Tooltip>
			),
		},
	];

	return (
		<List
			className='comment-list'
			header={`${data.length} replies`}
			itemLayout='horizontal'
			dataSource={data}
			renderItem={(item) => (
				<li>
					<Comment
						actions={item.actions}
						author={item.author}
						avatar={item.avatar}
						content={item.content}
						datetime={item.datetime}
					/>
				</li>
			)}
		/>
	);
};

export default Activities;
