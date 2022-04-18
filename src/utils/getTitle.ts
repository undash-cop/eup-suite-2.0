import _ from 'lodash';

const getTitle = (brandName: string, screenName: string) => {
	return _.isEmpty(brandName) ? screenName : _.isEmpty(screenName) ? '' : `${brandName} - ${screenName}`;
};
export default getTitle;
