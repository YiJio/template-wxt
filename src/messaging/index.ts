/*

typed messages between parts of the extension (popup, side panel, content script, background).
add a line to ProtocolMap, then `sendMessage` and `onMessage` know its input and output.

* talk to a page's content script: sendMessage('getSelection', undefined, tabId)
* talk to the background:           sendMessage('name', data)

*/

// packages
import { defineExtensionMessaging } from '@webext-core/messaging';
// types
import type { PageInfo, SelectionInfo } from '@/types';

interface ProtocolMap {
	// answered by the content script
	getSelection(): SelectionInfo;
	getPageInfo(data: { includeText: boolean }): PageInfo;
	highlightSelection(): boolean;
}

export const { sendMessage, onMessage } = defineExtensionMessaging<ProtocolMap>();
