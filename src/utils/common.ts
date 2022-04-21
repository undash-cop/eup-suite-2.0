/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description common function
 */
import _ from 'lodash';
import { CompareFn } from 'antd/lib/table/interface';

const detachedAppLoader = (): void => {
	const initialLoader: HTMLElement | null = document.getElementById('splash-screen');
	if (initialLoader && initialLoader.parentNode) {
		initialLoader.parentNode.removeChild(initialLoader);
	}
};

const sorter = {
	number: (field: string): CompareFn<any> => {
		return (current: unknown, next: unknown) => _.get(current, field) - _.get(next, field);
	},
	date: (field: string): CompareFn<any> => {
		return (current: unknown, next: unknown) => {
			const a = _.get(current, field);
			const b = _.get(next, field);

			return ((a === null) as any) - ((b === null) as any) || +(a > b) || -(a < b);
		};
	},
	text: (field: string): CompareFn<any> => {
		return (current: unknown, next: unknown) => {
			const firstValue = _.toLower(_.get(current, field));
			const secondValue = _.toLower(_.get(next, field));
			if (firstValue < secondValue) {
				return -1;
			}
			if (firstValue > secondValue) {
				return 1;
			}
			return 0;
		};
	},
};

const convertBase64 = (file: any) => {
	return new Promise((resolve, reject) => {
		const fileReader = new FileReader();
		fileReader.readAsDataURL(file);
		fileReader.onload = () => {
			resolve(fileReader.result);
		};
		fileReader.onerror = (error) => {
			reject(error);
		};
	});
};

export { detachedAppLoader, sorter, convertBase64 };
