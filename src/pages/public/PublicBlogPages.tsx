import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { v2, type PublicBlogPost, type PublicSite } from '@/lib/api';
import { useSafeQuery } from '@/lib/query';

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
	let el = document.head.querySelector(`meta[${attr}="${name}"]`);
	if (!el) {
		el = document.createElement('meta');
		el.setAttribute(attr, name);
		document.head.appendChild(el);
	}
	el.setAttribute('content', content);
}

function setCanonical(href: string) {
	let el = document.head.querySelector('link[rel="canonical"]');
	if (!el) {
		el = document.createElement('link');
		el.setAttribute('rel', 'canonical');
		document.head.appendChild(el);
	}
	el.setAttribute('href', href);
}

function useSeo(title: string, description: string, url: string) {
	useEffect(() => {
		const previous = document.title;
		document.title = title;
		setMeta('description', description);
		setMeta('og:title', title, 'property');
		setMeta('og:description', description, 'property');
		setMeta('og:url', url, 'property');
		setMeta('og:type', 'article', 'property');
		setCanonical(url);
		return () => {
			document.title = previous;
		};
	}, [title, description, url]);
}

function paragraphs(body: string) {
	return body
		.split(/\n{2,}/)
		.map((block) => block.trim())
		.filter(Boolean);
}

export function PublicBlogIndexPage() {
	const { orgId = '' } = useParams();
	const site = useSafeQuery(['public-site', orgId], () => v2.publicSite(orgId), null as PublicSite | null);
	const name = site.data?.org_name || 'Blog';
	useSeo(`${name} · Blog`, `Posts from ${name}`, `${window.location.origin}/blog/${orgId}`);

	if (site.isLoading) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center px-4">
				<p className="text-muted">Loading posts…</p>
			</div>
		);
	}
	if (site.isError || !site.data) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center px-4 text-center">
				<div>
					<p className="font-display text-2xl font-bold">Blog unavailable</p>
					<p className="mt-2 text-muted">This site has no public blog.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="atmosphere min-h-screen px-4 py-10">
			<div className="mx-auto max-w-2xl space-y-6">
				{site.data.org_logo_url ? (
					<img src={site.data.org_logo_url} alt="" className="h-10 w-auto max-w-[160px] object-contain" />
				) : null}
				<p className="eyebrow">{site.data.org_name}</p>
				<h1 className="font-display text-3xl font-bold">Blog</h1>
				{site.data.posts.length === 0 ? (
					<p className="text-muted">No published posts yet.</p>
				) : (
					<ul className="space-y-3">
						{site.data.posts.map((post) => (
							<li key={post.slug} className="data-panel px-4 py-4">
								<Link
									to={`/blog/${orgId}/${post.slug}`}
									className="font-display text-xl font-bold text-teal-deep underline"
								>
									{post.title}
								</Link>
								{post.excerpt ? <p className="mt-2 text-sm text-muted">{post.excerpt}</p> : null}
								<Link to={`/blog/${orgId}/${post.slug}`} className="mt-2 inline-block text-sm font-semibold text-teal-deep">
									Read post
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
}

export function PublicBlogPostPage() {
	const { orgId = '', slug = '' } = useParams();
	const post = useSafeQuery(
		['public-post', orgId, slug],
		() => v2.publicBlogPost(orgId, slug),
		null as PublicBlogPost | null,
	);
	const title = post.data?.title || 'Post';
	const description = post.data?.excerpt || post.data?.title || 'Blog post';
	useSeo(
		`${title}${post.data?.org_name ? ` · ${post.data.org_name}` : ''}`,
		description,
		`${window.location.origin}/blog/${orgId}/${slug}`,
	);

	if (post.isLoading) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center px-4">
				<p className="text-muted">Loading post…</p>
			</div>
		);
	}
	if (post.isError || !post.data) {
		return (
			<div className="atmosphere flex min-h-screen items-center justify-center px-4 text-center">
				<div>
					<p className="font-display text-2xl font-bold">Post unavailable</p>
					<p className="mt-2 text-muted">This post is not published.</p>
				</div>
			</div>
		);
	}

	return (
		<article className="atmosphere min-h-screen px-4 py-10">
			<div className="mx-auto max-w-2xl space-y-4">
				{post.data.org_logo_url ? (
					<img src={post.data.org_logo_url} alt="" className="h-10 w-auto max-w-[160px] object-contain" />
				) : null}
				<p className="eyebrow">
					<Link to={`/blog/${orgId}`}>{post.data.org_name || 'Blog'}</Link>
				</p>
				<h1 className="font-display text-3xl font-bold">{post.data.title}</h1>
				{post.data.published_at ? (
					<p className="text-xs text-muted">
						{new Date(post.data.published_at).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })}
					</p>
				) : null}
				{paragraphs(post.data.body).map((block) => (
					<p key={block.slice(0, 48)} className="text-sm leading-relaxed text-ink-soft">
						{block}
					</p>
				))}
			</div>
		</article>
	);
}
