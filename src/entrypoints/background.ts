// runs in the background: reacts to browser events, even when no popup is open.
// it can be shut down by the browser at any time, so keep state in storage, not variables
// packages
import { browser } from 'wxt/browser';
// messaging
import { sendMessage } from '@/messaging';
// storage
import { SnippetStorage } from '@/storage/snippets.storage';
// utils
import { BrowserUtil } from '@/utils/browser.util';

export default defineBackground(() => {
	// right-click menu: set up once, when the extension is installed or updated
	browser.runtime.onInstalled.addListener(async () => {
		await browser.contextMenus.removeAll();
		browser.contextMenus.create({ id: 'save-selection', title: 'Save "%s"', contexts: ['selection'] });
	});

	browser.contextMenus.onClicked.addListener(async (info, tab) => {
		if (info.menuItemId !== 'save-selection' || !info.selectionText) return;
		await SnippetStorage.add({ text: info.selectionText.trim(), url: tab?.url ?? info.pageUrl ?? '', title: tab?.title ?? '' });
	});

	// keyboard shortcut (see `commands` in wxt.config.ts)
	browser.commands.onCommand.addListener(async (command) => {
		if (command !== 'save-selection') return;
		try {
			const tabId = await BrowserUtil.getActiveTabId();
			const [{ text }, tab] = await Promise.all([sendMessage('getSelection', undefined, tabId), browser.tabs.get(tabId)]);
			if (text) await SnippetStorage.add({ text, url: tab.url ?? '', title: tab.title ?? '' });
		} catch {
			// no content script on this page (browser pages, the web store): nothing to save
		}
	});
});
