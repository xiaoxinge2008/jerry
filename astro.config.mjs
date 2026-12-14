// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 项目站的地址格式是 https://<用户名>.github.io/<仓库名>/
//
// ⚠️ 关键点：Astro 不会从 site 自动推导出 base，两者必须都写。
// 只配 site 的话，打包出来的 CSS/JS 会指向 https://xxx.github.io/_astro/...
// 而不是 https://xxx.github.io/jerry/_astro/...，线上就是一片空白。
//
// 以后换成独立域名（根路径部署）时，把 base 改成 '/' 或者整行删掉，
// 同时把 site 改成 https://你的域名/，并且同步修改 public/robots.txt。
export default defineConfig({
  site: 'https://xiaoxinge2008.github.io/jerry/',
  base: '/jerry',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
