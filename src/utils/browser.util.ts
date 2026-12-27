// things Chrome, Edge and Firefox do differently
// packages
import { browser } from 'wxt/browser';

// Firefox calls the side panel a "sidebar"
type FirefoxSidebar = { sidebarAction?: { open(): Promise<void> } };

export const BrowserUtil = {
	// call from a click: browsers only open it for a real user action
	async openSidePanel() {
		if (import.meta.env.FIREFOX) return (browser as unknown as FirefoxSidebar).sidebarAction?.open();
		const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
		if (tab?.windowId !== undefined) await browser.sidePanel.open({ windowId: tab.windowId });
	},
	async getActiveTabId() {
		const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
		if (!tab?.id) throw new Error('No active tab.');
		return tab.id;
	},
}
