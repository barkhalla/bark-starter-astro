import { defineConfig } from 'astro/config';

export default defineConfig({
	// Pictures live with the content, where Bark uploads them: content/public/media → /media
	publicDir: './content/public',
	trailingSlash: 'always'
});
