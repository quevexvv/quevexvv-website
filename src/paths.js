const projectPath = '/quevexvv-website/';
export const site = new URL(process.env.PROJECT_PAGES === 'true' ? projectPath : '/', 'https://quevexvv.github.io');
export const root = site.pathname;
export const pages = { en: '', ru: 'ru/' };

export function projectRedirects() {
  if (root !== '/') return {};
  const redirects = {};
  for (const [lang, directory] of Object.entries(pages)) {
    const target = '/' + directory;
    const url = site.href + directory;
    const html = `<!doctype html>
<html lang="${lang}">
<meta charset="utf-8">
<title>${url}</title>
<link rel="canonical" href="${url}">
<script>location.replace('${target}' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=${target}">
<a href="${target}">${url}</a>
</html>`;
    redirects[projectPath + directory + 'index.html'] = html;
    if (lang === 'ru') redirects[projectPath + 'ru.html'] = html;
  }
  return redirects;
}
