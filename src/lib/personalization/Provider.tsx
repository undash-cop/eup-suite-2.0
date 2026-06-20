/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Personalization provider
 */

import React from 'react';

interface IProps {
	config: any;
	children?: React.ReactNode;
}

export const ScreenContext = React.createContext({});

const Provider: React.FC<IProps> = (props) => {
	const { children, ...restProps } = props;

	// const { data, isLoading } = useKeycloakAttributes(id, { enabled: !!id });
	// const updateResult = useUpdateKeycloakAttribute();

	// const handleUpdate = (key: string, value: string) => {
	// 	updateResult.mutate({ id, key, value });
	// };

	// if (isLoading) {
	// 	return <Spin />;
	// }

	return (
		<ScreenContext.Provider
			value={{
				attributes: {},
				...restProps,
			}}
		>
			{children}
		</ScreenContext.Provider>
	);
};

export default Provider;
