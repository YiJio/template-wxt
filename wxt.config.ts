// extension build settings. https://wxt.dev/api/config.html
// packages
import { defineConfig } from 'wxt';

export default defineConfig({
	modules: ['@wxt-dev/module-react'],
	srcDir: 'src',
	// MV3 everywhere. WXT would otherwise build Firefox and Safari as MV2
	manifestVersion: 3,
	manifest: ({ browser }) => ({
		name: 'PROJECT',
		description: 'PROJECT description',
		// narrow these per extension. activeTab alone is enough for many ideas
		permissions: ['storage', 'activeTab', 'contextMenus'],
		// keyboard shortcut: people can change it in the browser's shortcut settings
		commands: {
			'save-selection': {
				suggested_key: { default: 'Alt+Shift+S' },
				description: 'Save the selected text',
			},
		},
		// Firefox needs an ID to use storage and to be published. change it for every extension
		...(browser === 'firefox' && {
			browser_specific_settings: { gecko: {
				id: 'project@example.com',
				strict_min_version: '140.0',
				// what you collect: change it if the extension sends data anywhere. https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/
				data_collection_permissions: { required: ['none'] },
			},
		},
		}),
	}),
});
