// Pass TeX through Marked without treating its underscores or backslashes
// as Markdown. Stellar loads MathJax on posts that opt in.
const { escapeHTML } = require('hexo-util');

hexo.extend.filter.register('marked:extensions', extensions => {
  extensions.push({
    name: 'displayMath',
    level: 'block',
    start(source) {
      return source.indexOf('$$');
    },
    tokenizer(source) {
      const match = /^\$\$\n([\s\S]+?)\n\$\$(?=\n|$)\n?/.exec(source);
      if (match) {
        return { type: 'displayMath', raw: match[0], tex: match[1] };
      }
    },
    renderer(token) {
      return `<div>$$${escapeHTML(token.tex)}$$</div>\n`;
    },
  }, {
    name: 'inlineMath',
    level: 'inline',
    start(source) {
      return source.indexOf('$');
    },
    tokenizer(source) {
      const match = /^\$([^$\n]+)\$/.exec(source);
      if (match) {
        return { type: 'inlineMath', raw: match[0], tex: match[1] };
      }
    },
    renderer(token) {
      return `<span>$${escapeHTML(token.tex)}$</span>`;
    },
  });
});
