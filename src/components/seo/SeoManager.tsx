import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_ORIGIN, seoForPath } from '@/config/seo';

function upsertMeta(selector: string, create: () => HTMLMetaElement, content: string) {
	let element = document.head.querySelector(selector);
	if (!element) {
		element = create();
		document.head.appendChild(element);
	}
	element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
	let element = document.head.querySelector(`link[rel="${rel}"]`);
	if (!element) {
		element = document.createElement('link');
		element.setAttribute('rel', rel);
		document.head.appendChild(element);
	}
	element.setAttribute('href', href);
}

export function SeoManager() {
	const location = useLocation();

	useEffect(() => {
		const seo = seoForPath(location.pathname);
		const url = `${SITE_ORIGIN}${location.pathname === '/' ? '/' : location.pathname}`;
		document.title = seo.title;
		upsertMeta('meta[name="description"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('name', 'description');
			return meta;
		}, seo.description);
		upsertMeta('meta[name="robots"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('name', 'robots');
			return meta;
		}, seo.index === false ? 'noindex, nofollow' : 'index, follow');
		upsertLink('canonical', url);
		upsertMeta('meta[property="og:title"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('property', 'og:title');
			return meta;
		}, seo.title);
		upsertMeta('meta[property="og:description"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('property', 'og:description');
			return meta;
		}, seo.description);
		upsertMeta('meta[property="og:url"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('property', 'og:url');
			return meta;
		}, url);
		upsertMeta('meta[property="og:type"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('property', 'og:type');
			return meta;
		}, 'website');
		upsertMeta('meta[name="twitter:card"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('name', 'twitter:card');
			return meta;
		}, 'summary');
		upsertMeta('meta[name="twitter:title"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('name', 'twitter:title');
			return meta;
		}, seo.title);
		upsertMeta('meta[name="twitter:description"]', () => {
			const meta = document.createElement('meta');
			meta.setAttribute('name', 'twitter:description');
			return meta;
		}, seo.description);
	}, [location.pathname]);

	return null;
}
