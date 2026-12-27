// reads details of the current web page. runs in the content script
// types
import type { PageInfo } from '@/types';

export const PageUtil = {
	getInfo(includeText = false): PageInfo {
		return {
			title: document.title,
			url: location.href,
			description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? '',
			text: includeText ? document.body?.innerText ?? '' : undefined,
		};
	},
}
