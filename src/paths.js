export const projectPath = '/quevexvv-website/';
export const site = new URL(process.env.PROJECT_PAGES === 'true' ? projectPath : '/', 'https://quevexvv.github.io');
export const root = site.pathname;
export const pages = { en: '', ru: 'ru/' };
