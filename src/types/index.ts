// put all types in here and export them out

export interface Snippet {
	id: string;
	text: string;
	url: string;
	title: string;
	createdAt: number;
}

export interface Settings {
	/** show the little toolbar when text is selected on a page */
	toolbar: boolean;
	theme: 'system' | 'light' | 'dark';
}

export interface SelectionInfo {
	text: string;
	position: SelectionPosition | null;
}

export interface SelectionPosition {
	top: number;
	left: number;
	width: number;
	height: number;
	/** relative to the visible part of the page */
	viewportTop: number;
	viewportLeft: number;
}

export interface PageInfo {
	title: string;
	url: string;
	description: string;
	text?: string;
}
