/**
 * @author Harish.R <harish.r@undash-cop.com>
 * @description Namespace for Search component
 */

/**
 * namespace
 */
// tslint:disable-next-line: no-namespace
declare namespace SearchDocumentNS {
	/**
	 * for what the modal is used for
	 *
	 * @type {'add_document' | 'play_content' | undefined}
	 * @memberof {SearchDocumentNS}
	 */
	type ModalFor = 'add_document' | 'play_content' | undefined;

	interface IDocument {
		search_engine_document_id: string;
		downvoted_users: string[];
		downvotes: number;
		keywords: string[];
		document_type: string;
		name: string;
		upvoted_users: string[];
		upvotes: number;
		url: string;
		status: string;
		file_name: string;
		video_url: string;
		cc_url: string;
		application: string;
		roles: string[];
		status: string;
		mediaType: string;
		category: string[];
		document_type: string;
		author: string;
		authoring_stage: string;
	}

	type IDocument = import('app-ui/client/api').SearchResponseModel;

	/**
	 * state for the search content component
	 */
	interface IValues {
		/**
		 * loader for this component
		 *
		 * @type {boolean}
		 * @memberof {IValues}
		 */
		loader: boolean;

		/**
		 * search api error
		 *
		 * @type {boolean}
		 * @memberof {IValues}
		 */
		searchApiError: boolean;
		/**
		 * documents
		 *
		 * @type {IDocument[]}
		 * @memberof {IValues}
		 */
		documents: IDocument[];
		/**
		 * selected search result
		 *
		 * @type {string}
		 * @memberof {IATNSetSelectedSearchResult}
		 */
		selectedSearchResult: string;
		/**
		 * flag to tell whether to open modal or not
		 *
		 * @type {boolean}
		 * @memberof {IATNToggleModalVisibility}
		 */
		isModalOpen: boolean;
		/**
		 * if modal is opened then for what the modal is opened else it will be undefined
		 *
		 * @type {boolean}
		 * @memberof {IATNToggleModalVisibility}
		 */
		modalFor: ModalFor;
		selectedMediaFileName: string;
	}

	/**
	 * values returned by the map dispatch to props function
	 *
	 * @interface
	 * @memberof SearchDocumentNS
	 */
	interface IActions {
		/**
		 * action creator to return async action to search content using api
		 */
		searchDocument: (value: string, tags: string[]) => void;
		/**
		 * action creator to return action to set data necessary to play a content
		 *
		 * @param url - url of the content
		 * @param description - description of the content
		 * @param mediaType  - what type of content it is
		 */
		setDataToPlayContentInModal: (selectedDocument: SearchDocumentNS.IDocument) => void;

		/**
		 * action creator to return action to set the flag that makes the modal to close
		 */
		closeModal: () => void;
		setDocument: (document: Record<string, any>[]) => void;
		setSearchApiError: () => void;
		setAssignedRoles: (assignedRoles: string[]) => void;
	}
	interface ISearchContentProps extends IValues {
		actions: IActions;
		spekiRoles: string[];
		settings: Record<string, any>;
		assignedRoles: string[];
		selectedDocument: SearchDocumentNS.IDocument;
		ratingEnabled: boolean;
		assignedRoles: string[];
	}
	/**
	 * props for the component to show list of documents
	 *
	 * @interface
	 * @memberof SearchDocumentNS
	 */
	interface IListDocumentsProps {
		/**
		 * loader
		 *
		 * @type {boolean}
		 * @memberof {IListDocumentsProps}
		 */
		loader: boolean;
		/**
		 * search api error
		 *
		 * @type {boolean}
		 * @memberof {IListDocumentsProps}
		 */
		searchApiError: boolean;
		/**
		 * documents
		 *
		 * @type {IDocument[]}
		 * @memberof {IListDocumentsProps}
		 */
		documents: IDocument[];

		/**
		 * action creator to return action to set data necessary to play a content
		 *
		 * @param url - url of the content
		 * @param description - description of the content
		 * @param mediaType  - what type of content it is
		 */
		setDataToPlayContentInModal: IActions['setDataToPlayContentInModal'];
		/**
		 * selected search result
		 *
		 * @type {string}
		 * @memberof {IATNSetSelectedSearchResult}
		 */
		selectedSearchResult: string;
		ratingEnabled: boolean;
		primaryColor: string;
		applyRoleFilter: boolean;
		fieldsInfo: ManageDocumentsNS.IField[] | undefined;
	}

	/**
	 * props for the component to search for documents
	 *
	 * @interface
	 * @memberof SearchDocumentNS
	 */
	interface ISearchDocumentProps {
		/**
		 * loader for the input
		 *
		 * @type {boolean}
		 * @memberof {ISearchDocumentProps}
		 */
		inputLoader: boolean;
		/**
		 * results for the searched value
		 *
		 * @type {string[]}
		 * @memberof {ISearchDocumentProps}
		 */
		searchResults: string[];
		/**
		 * action creator to return async action to call the api to get the search results based on search value
		 */
		setSearchResults: (searchedValue: string, tags: string[]) => void;
		/**
		 * flag to check whether the suggest api has resolved successfully or not
		 *
		 * @type {boolean}
		 * @memberof {ISearchDocumentProps}
		 */
		suggestApiError: boolean;
		/**
		 * action creator to return async action to search content using api
		 */
		searchDocument: (value: string, tags: string[]) => void;
		/**
		 * tags
		 */
		roles: string[];
		applyRoleFilter: boolean;
		listUnasignedRoles: boolean;
		isFetched: boolean;
		assignedRoles: string[];
	}
	interface ISearchContentState {
		enteredInputValue: string;
		selectedRoles: string[];
	}
}
