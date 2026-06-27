/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Admin home dashboard
 */

import React from 'react';

import HomeDashboard from 'components/Home/HomeDashboard';
import ModulePageHeader from 'components/common/ModulePageHeader';

const Home = () => (
	<ModulePageHeader title='Home' subTitle='Cross-module overview for your workspace' shellClassName='eup-home-shell'>
		<HomeDashboard />
	</ModulePageHeader>
);

export default Home;
