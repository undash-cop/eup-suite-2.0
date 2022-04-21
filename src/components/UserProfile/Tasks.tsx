import React from 'react';
import { List, Avatar, Skeleton } from 'antd';
const count = 3;
const fakeDataUrl = `https://randomuser.me/api/?results=${count}&inc=name,gender,email,nat,picture&noinfo`;

class LoadMoreList extends React.Component {
	state = {
		initLoading: true,
		loading: false,
		data: [],
		list: [],
	};

	componentDidMount() {
		fetch(fakeDataUrl)
			.then((res) => res.json())
			.then((res) => {
				this.setState({
					initLoading: false,
					data: res.results,
					list: res.results,
				});
			});
	}

	render() {
		const { initLoading, list } = this.state;

		return (
			<List
				className='demo-loadmore-list'
				loading={initLoading}
				itemLayout='horizontal'
				dataSource={list}
				renderItem={(item: any) => (
					<List.Item actions={[<a key='list-loadmore-edit'>edit</a>, <a key='list-loadmore-more'>more</a>]}>
						<Skeleton avatar title={false} loading={item.loading} active>
							<List.Item.Meta
								avatar={<Avatar src={item.picture.large} />}
								title={<a href='https://ant.design'>{item.name.last}</a>}
								description='Ant Design, a design language for background applications, is refined by Ant UED Team'
							/>
							<div>content</div>
						</Skeleton>
					</List.Item>
				)}
			/>
		);
	}
}

export default () => <LoadMoreList />;
