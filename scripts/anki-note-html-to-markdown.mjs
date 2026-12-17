// Minimal HTML → markdown for Anki note fields (no deps). Output is plain markdown: no raw HTML, no images, no scripts.
const ENTITIES = { '&nbsp;': ' ', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&amp;': '&' };
const decode = (t) => t.replace(/&(nbsp|lt|gt|quot|apos|amp|#39);/g, (m) => ENTITIES[m]).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const tidy = (t) => t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

export function htmlToPlainText(html) {
  return decode(html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

export function htmlToMarkdown(html) {
  let s = html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '').replace(/<img\b[^>]*>/gi, '');
  s = s.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_, body) => `\n\n\`\`\`text\n${decode(body.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).replace(/\n+$/, '')}\n\`\`\`\n\n`);
  s = s.replace(/<a\b[^>]*?href="(https?:[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
    const label = text.replace(/<[^>]+>/g, '').trim();
    return label ? `[${label}](${href.replace(/\)/g, '%29')})` : '';
  });
  s = s.replace(/<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**').replace(/<(i|em)\b[^>]*>([\s\S]*?)<\/\1>/gi, '*$2*');
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, c) => `\`${c.replace(/<[^>]+>/g, '')}\``);
  s = s.replace(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi, (_, t) => `\n\n**${t.replace(/<[^>]+>/g, '').trim()}**\n\n`);
  s = s.replace(/<li\b[^>]*>/gi, '\n- ').replace(/<\/(ul|ol)>/gi, '\n\n').replace(/<br\s*\/?>/gi, '\n');
  // tables → one "a | b | c" bullet per row (the exports have no stable header markup)
  s = s.replace(/<\/t[dh]>\s*<t[dh]\b[^>]*>/gi, ' | ').replace(/<tr\b[^>]*>/gi, '\n- ').replace(/<\/(p|div|tr|table|blockquote)>/gi, '\n\n');
  s = decode(s.replace(/<[^>]+>/g, ''));
  return tidy(s);
}
