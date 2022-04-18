/**
 * @author Karthik <karthik.x@314ecorp.com>
 * @description common function
 */

const detachedAppLoader = (): void => {
	const initialLoader: HTMLElement | null = document.getElementById('splash-screen');
	if (initialLoader && initialLoader.parentNode) {
		initialLoader.parentNode.removeChild(initialLoader);
	}
};

export { detachedAppLoader };
