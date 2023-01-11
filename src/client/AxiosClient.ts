/**
 * @author Suman KN <sumankn@undash-cop.com>
 * @description Client
 */

import _ from 'lodash';
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import log from 'loglevel';
import { KeycloakInstance } from 'keycloak-js';

import config from 'config/client.config';

import { OrganizationApi } from 'client/api/Apis/organization-api';
import { SettingsApi } from 'client/api/Apis/settings-api';
import { UsersApi } from 'client/api/Apis/users-api';
import { EntityDefinitionApi } from 'client/api/Apis/entity-definition-api';
import { EntityGraphDefinitionApi } from 'client/api/Apis/entity-graph-definition-api';
import { ProjectApi } from 'client/api/Apis/project-api';
import { ScrumBoardApi } from 'client/api/Apis/scrum-board-api';
import { TaskApi } from 'client/api/Apis/task-api';
import { CompanyApi } from 'client/api/Apis/company-api';
import { ContactApi } from 'client/api/Apis/contact-api';
import { AuditHistoryApi } from 'client/api/Apis/audit-history-api';
import { CompanyContactApi } from 'client/api/Apis/company-contact-api';
import { FormSubmissionApi } from 'client/api/Apis/form-submission-api';
// import { CountryStatesApi } from '@penknife/common/openapi/Apis/country-states-api';
// import { DocumentApi } from '@penknife/common/openapi/Apis/document-api';
// import { ElasticSearchApi } from '@penknife/common/openapi/Apis/elastic-search-api';
// import { JobOrderApi } from '@penknife/common/openapi/Apis/job-order-api';
// import { JobSubmissionApi } from '@penknife/common/openapi/Apis/job-submission-api';
// import { KeycloakApi } from '@penknife/common/openapi/Apis/keycloak-api';
// import { LeadApi } from '@penknife/common/openapi/Apis/lead-api';
// import { ListOfValuesApi } from '@penknife/common/openapi/Apis/list-of-values-api';
// import { PlacementApi } from '@penknife/common/openapi/Apis/placement-api';
// import { SavedSearchApi } from '@penknife/common/openapi/Apis/saved-search-api';
// import { StaticListApi } from '@penknife/common/openapi/Apis/static-list-api';
// import { UpdateAttributesApi } from '@penknife/common/openapi/Apis/update-attributes-api';


class AxiosClient {
	minValidity!: number;
	keycloak!: KeycloakInstance;
	OrganizationApi!: OrganizationApi;
	SettingsApi!: SettingsApi;
	UsersApi!: UsersApi;
	EntityDefinitionApi!: EntityDefinitionApi;
	EntityGraphDefinitionApi!: EntityGraphDefinitionApi;
	ProjectApi!: ProjectApi;
	ScrumBoardApi!: ScrumBoardApi;
	TaskApi!: TaskApi;
	ContactApi!: ContactApi;
	AuditHistoryApi!: AuditHistoryApi;
	CompanyApi!: CompanyApi;
	CompanyContactApi!: CompanyContactApi;
	FormSubmissionApi!: FormSubmissionApi;
	// DocumentApi!: DocumentApi;
	// ElasticSearchApi!: ElasticSearchApi;
	// JobOrderApi!: JobOrderApi;
	// JobSubmissionApi!: JobSubmissionApi;
	// KeycloakApi!: KeycloakApi;
	// LeadApi!: LeadApi;
	// ListOfValuesApi!: ListOfValuesApi;
	// OpportunityApi!: OpportunityApi;
	// PlacementApi!: PlacementApi;
	// SavedSearchApi!: SavedSearchApi;
	// StaticListApi!: StaticListApi;
	// UpdateAttributesApi!: UpdateAttributesApi;

	init = (keycloak: KeycloakInstance, minValidity = 5): void => {
		this.keycloak = keycloak;
		this.minValidity = minValidity;

		const client = axios.create(config);
		const basePath = config.baseURL;
		client.interceptors.request.use(this.requestInterceptor, this.rejectInterceptor);
		client.interceptors.response.use(this.responseInterceptor, this.rejectInterceptor);
		this.OrganizationApi = new OrganizationApi(undefined, basePath, client);
		this.SettingsApi = new SettingsApi(undefined, basePath, client);
		this.UsersApi = new UsersApi(undefined, basePath, client);
		this.EntityDefinitionApi = new EntityDefinitionApi(undefined, basePath, client);
		this.EntityGraphDefinitionApi = new EntityGraphDefinitionApi(undefined, basePath, client);
		this.ProjectApi = new ProjectApi(undefined, basePath, client);
		this.ScrumBoardApi = new ScrumBoardApi(undefined, basePath, client);
		this.TaskApi = new TaskApi(undefined, basePath, client);
		this.ContactApi = new ContactApi(undefined, basePath, client);
		this.AuditHistoryApi = new AuditHistoryApi(undefined, basePath, client);
		this.CompanyApi = new CompanyApi(undefined, basePath, client);
		this.CompanyContactApi = new CompanyContactApi(undefined, basePath, client);
		this.FormSubmissionApi = new FormSubmissionApi(undefined, basePath, client);
		// this.DocumentApi = new DocumentApi(undefined, basePath, client);
		// this.ElasticSearchApi = new ElasticSearchApi(undefined, basePath, client);
		// this.JobOrderApi = new JobOrderApi(undefined, basePath, client);
		// this.JobSubmissionApi = new JobSubmissionApi(undefined, basePath, client);
		// this.KeycloakApi = new KeycloakApi(undefined, basePath, client);
		// this.LeadApi = new LeadApi(undefined, basePath, client);
		// this.ListOfValuesApi = new ListOfValuesApi(undefined, basePath, client);
		// this.OpportunityApi = new OpportunityApi(undefined, basePath, client);
		// this.PlacementApi = new PlacementApi(undefined, basePath, client);
		// this.SavedSearchApi = new SavedSearchApi(undefined, basePath, client);
		// this.StaticListApi = new StaticListApi(undefined, basePath, client);
		// this.UpdateAttributesApi = new UpdateAttributesApi(undefined, basePath, client);
	};

	requestInterceptor = async (requestConfig: AxiosRequestConfig): Promise<AxiosRequestConfig> => {
		try {
			await this.keycloak.updateToken(this.minValidity);
			if (_.isString(this.keycloak.token)) {
				_.setWith(requestConfig, 'headers.Authorization', `Bearer ${this.keycloak.token}`, Object);
			}
			// _.setWith(requestConfig, 'headers.X-B3-SpanId', nanoid.generateSpanID(), Object);
			// _.setWith(requestConfig, 'headers.X-B3-TraceId', nanoid.getTrackingID(), Object);
			return requestConfig;
		} catch (ex) {
			log.error('[AxiosInterceptor]', ex);
			this.keycloak.clearToken();
			return Promise.reject(requestConfig);
		}
	};

	responseInterceptor = (response: AxiosResponse): unknown => {
		const { data, headers } = response;

		if (data && data.status === 'Success') {
			return {
				...response,
				data: data.data,
			};
		}

		if (headers['content-type'] !== 'application/json') {
			return response;
		}

		log.error('[AxiosInterceptor] Not following response standard', response);
		return Promise.reject({
			...response,
			data: data.error,
		});
	};

	rejectInterceptor = (error: AxiosError): Promise<never> => {
		if (error.response) {
			log.error('[AxiosInterceptor]', error.response.status);
			switch (error.response.status) {
				case 400:
					log.error('[AxiosInterceptor] Bad Request');
					break;
				case 401:
					log.error('[AxiosInterceptor] UnAuthorized');
					void this.keycloak.logout();
					break;
				case 403:
					log.error('[AxiosInterceptor] Forbidden');
					break;
				case 404:
					log.error('[AxiosInterceptor] Not Found');
					break;
			}
		}
		return Promise.reject(error);
	};
}

export default AxiosClient;
