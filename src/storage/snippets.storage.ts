// the sample data this template saves: pieces of text picked from web pages
// packages
import { storage } from '#imports';
// types
import type { Snippet } from '@/types';

const MAX_SNIPPETS = 200;

export const snippetsItem = storage.defineItem<Snippet[]>('local:snippets', { fallback: [] });

export const SnippetStorage = {
	async add(data: Pick<Snippet, 'text' | 'url' | 'title'>) {
		const snippet: Snippet = { ...data, id: crypto.randomUUID(), createdAt: Date.now() };
		await snippetsItem.setValue([snippet, ...(await snippetsItem.getValue())].slice(0, MAX_SNIPPETS));
		return snippet;
	},
	async remove(id: string) {
		await snippetsItem.setValue((await snippetsItem.getValue()).filter((snippet) => snippet.id !== id));
	},
	async clear() {
		await snippetsItem.setValue([]);
	},
};
