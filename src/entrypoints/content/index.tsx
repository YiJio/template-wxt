// runs inside every web page that matches. it can read the page but lives in its own JavaScript world
// packages
import ReactDOM from 'react-dom/client';
// components
import { SelectionToolbar } from '@/components/selection-toolbar/selection-toolbar';
// messaging
import { onMessage } from '@/messaging';
// utils
import { PageUtil } from '@/utils/page.util';
import { SelectionUtil } from '@/utils/selection.util';

export default defineContentScript({
	// narrow this to the sites you need, e.g. ['https://*.example.com/*']
	matches: ['<all_urls>'],
	// styles go inside the shadow root, so they never mix with the web page's styles
	cssInjectionMode: 'ui',
	async main(ctx) {
		// answers for the popup, side panel and background
		onMessage('getSelection', () => SelectionUtil.get());
		onMessage('getPageInfo', ({ data }) => PageUtil.getInfo(data.includeText));
		onMessage('highlightSelection', () => SelectionUtil.highlight());

		// the toolbar that appears next to selected text
		const ui = await createShadowRootUi(ctx, {
			name: 'selection-toolbar',
			position: 'inline',
			anchor: 'body',
			onMount: (container) => {
				const root = ReactDOM.createRoot(container);
				root.render(<SelectionToolbar />);
				return root;
			},
			onRemove: (root) => root?.unmount(),
		});
		ui.mount();
	},
});
