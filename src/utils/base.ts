/**
 * 子路径部署（GitHub Pages 项目站 /jerry）时，public/ 目录里的资源
 * 不会被 Astro 自动加上 base 前缀，必须手动拼。
 * 换成根路径部署时 base 变成 ''，这个函数就等同于原样返回。
 */
const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

export function withBase(path?: string | ''): string {
  if (!path) return '';
  // 外链、锚点、邮件协议原样放行
  if (/^(https?:|mailto:|tel:|#|\/\/)/i.test(path)) return path;
  return `${base}/${path.replace(/^\/+/, '')}`;
}
