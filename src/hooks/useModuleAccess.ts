import _ from 'lodash';
import { useValues } from 'kea';

import appLogic from 'logics/appLogic';
import { SCREEN_ROLES_CONFIG } from 'config/rolesConfig';

const useModuleAccess = () => {
	const { realmRoles, isAppAdmin } = useValues(appLogic);

	const hasRole = (role?: string) => {
		if (!role) {
			return true;
		}
		return isAppAdmin || _.includes(realmRoles, role);
	};

	return {
		isAppAdmin,
		canViewContacts: hasRole(SCREEN_ROLES_CONFIG.crmContacts.role),
		canViewTasks: hasRole(SCREEN_ROLES_CONFIG.taskAndEvents.role),
		canViewProjects: hasRole(SCREEN_ROLES_CONFIG.developmentProjects.role),
		canViewForms: hasRole(SCREEN_ROLES_CONFIG.webHostingForms.role),
	};
};

export default useModuleAccess;
