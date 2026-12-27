// opens when the toolbar icon is clicked. closes as soon as the person clicks away
// packages
import { useEffect, useState } from 'react';
import { browser } from 'wxt/browser';
// components
import { Button } from '@/components';
// hooks
import { useStorageItem } from '@/hooks/use-storage-item';
import { useTheme } from '@/hooks/use-theme';
// messaging
import { sendMessage } from '@/messaging';
// storage
import { SnippetStorage, snippetsItem } from '@/storage/snippets.storage';
// types
import type { PageInfo, SelectionInfo } from '@/types';
// utils
import { BrowserUtil } from '@/utils/browser.util';
// styles
import './styles.css';

interface Current {
	tabId: number;
	page: PageInfo;
	selection: SelectionInfo;
}

export default function App() {
	useTheme();
	const [snippets] = useStorageItem(snippetsItem);
	// states
	const [current, setCurrent] = useState<Current | null>(null);
	const [problem, setProblem] = useState('');
	const [note, setNote] = useState('');

	useEffect(() => {
		(async () => {
			try {
				const tabId = await BrowserUtil.getActiveTabId();
				const [page, selection] = await Promise.all([
					sendMessage('getPageInfo', { includeText: false }, tabId),
					sendMessage('getSelection', undefined, tabId),
				]);
				setCurrent({ tabId, page, selection });
			} catch {
				// browser pages (settings, the web store) cannot run content scripts, and pages that were
				// open before the extension was installed have none yet: reload those
				setProblem('This page cannot be read. If it is a normal web page, reload it and try again.');
			}
		})();
	}, []);

	const save = async () => {
		if (!current?.selection.text) return setNote('Select some text on the page first.');
		await SnippetStorage.add({ text: current.selection.text, url: current.page.url, title: current.page.title });
		setNote('Saved.');
	};

	const highlight = async () => setNote((await sendMessage('highlightSelection', undefined, current!.tabId)) ? 'Highlighted.' : 'Select text inside one paragraph first.');

	return (
		<main className='popup h-stack'>
			<h1>PROJECT</h1>
			{problem && <p className='h-muted'>{problem}</p>}
			{current && (
				<div className='h-stack'>
					<strong className='popup__title'>{current.page.title || current.page.url}</strong>
					<span className='h-muted'>{current.selection.text ? `Selected: ${current.selection.text.slice(0, 80)}` : 'Nothing selected'}</span>
				</div>
			)}
			<div className='popup__actions'>
				<Button disabled={!current} onClick={save}>Save selection</Button>
				<Button variant='outline' disabled={!current} onClick={highlight}>Highlight</Button>
				<Button variant='outline' onClick={() => BrowserUtil.openSidePanel().then(() => window.close())}>Saved ({snippets?.length ?? 0})</Button>
				<Button variant='outline' onClick={() => browser.runtime.openOptionsPage()}>Settings</Button>
			</div>
			{note && <span className='h-muted'>{note}</span>}
		</main>
	);
}
