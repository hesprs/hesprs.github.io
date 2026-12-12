import type { App } from 'vue';
import '$/styles.scss';
import ProjectPage from '$/ProjectPage.vue';
import Theme from 'vitepress-theme-trito';

const theme = {
	enhanceApp({ app }: { app: App }) {
		app.component('Project', ProjectPage);
	},
	extends: Theme,
};

export default theme;
