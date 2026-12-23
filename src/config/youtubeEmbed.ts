/** Turn a YouTube watch or share link into an embed URL the page can frame. */
export function youtubeEmbedUrl(url: string): string {
	const text = url.trim();
	if (!text) return '';
	try {
		const parsed = new URL(text);
		const host = parsed.hostname.replace(/^www\./, '').replace(/^m\./, '');
		let id = '';
		if (host === 'youtu.be') {
			id = parsed.pathname.split('/').filter(Boolean)[0] || '';
		} else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
			const parts = parsed.pathname.split('/').filter(Boolean);
			if (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') id = parts[1] || '';
			else id = parsed.searchParams.get('v') || '';
		}
		id = id.replace(/[^a-zA-Z0-9_-]/g, '');
		return id ? `https://www.youtube-nocookie.com/embed/${id}` : '';
	} catch {
		return '';
	}
}
