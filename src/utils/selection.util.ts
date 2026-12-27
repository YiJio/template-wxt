// reads and marks the text a person has selected on a web page. runs in the content script
// types
import type { SelectionInfo, SelectionPosition } from '@/types';

export const SelectionUtil = {
	getText() {
		return window.getSelection()?.toString().trim() ?? '';
	},
	getPosition(): SelectionPosition | null {
		const selection = window.getSelection();
		if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return null;
		const rect = selection.getRangeAt(0).getBoundingClientRect();
		return {
			top: rect.top + window.scrollY,
			left: rect.left + window.scrollX,
			width: rect.width,
			height: rect.height,
			viewportTop: rect.top,
			viewportLeft: rect.left,
		};
	},
	get(): SelectionInfo {
		return { text: this.getText(), position: this.getPosition() };
	},
	// wraps the selection in <mark>. selections that cross several elements cannot be wrapped this way:
	// use a library such as rangy or the CSS Custom Highlight API for those
	highlight(background = '#ffe58a') {
		const selection = window.getSelection();
		if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return false;
		const mark = document.createElement('mark');
		mark.dataset.extensionHighlight = 'true';
		mark.style.background = background;
		try {
			selection.getRangeAt(0).surroundContents(mark);
			selection.removeAllRanges();
			return true;
		} catch {
			return false;
		}
	},
}
