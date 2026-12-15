const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { escapeHTML, url_for } = require('hexo-util')

function contacts() {
  const { github, linkedin, email } = hexo.config.contact
  return [
    ['GitHub', github],
    ['LinkedIn', linkedin],
    ['Email', email && 'mailto:' + email]
  ].filter(([, href]) => href)
}

hexo.extend.helper.register('contact_links', contacts)
hexo.extend.tag.register('contact_links', () => contacts()
  .map(([name, href]) => `<a href="${escapeHTML(href)}">${name}</a>`).join(' · '))

// Build one reading order for the Notes index, sidebar and article headings.
function groupNotes(posts) {
  const groups = new Map()
  for (const post of posts.toArray()) {
    if (post.indexing === false) continue
    const subject = post.categories.toArray().find(category => category.parent)?.name || 'General'
    if (!groups.has(subject)) groups.set(subject, [])
    groups.get(subject).push(post)
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b)).map(([name, items]) => {
    items.sort((a, b) => (a.note_order ?? Infinity) - (b.note_order ?? Infinity)
      || a.date - b.date || a.slug.localeCompare(b.slug))
    const notes = items.map((post, i) => ({
      post, number: String(i + 1).padStart(3, '0'), title: post.short_title || post.title
    }))
    return { name, notes }
  })
}

let subjects = []
const headings = new Map()
hexo.extend.helper.register('note_subjects', () => subjects)

// Keep each Notes subject together. Insights retains Stellar's regular pagination.
hexo.on('ready', () => {
  const { generator } = hexo.extend
  const index = generator.get('index')
  for (const [section, path] of [['Notes', ''], ['Insights', 'insights/']]) {
    generator.register(path ? 'insights' : 'index', async function (locals) {
      const posts = locals.categories.findOne({ name: section })?.posts || locals.posts.filter(() => false)
      const options = { ...this.config.index_generator, path }
      if (section === 'Notes') {
        subjects = groupNotes(posts)
        headings.clear()
        for (const { name, notes } of subjects) {
          for (const { post, number } of notes) {
            headings.set(post.path, name + ' ' + number + '｜' + post.title)
          }
        }
        options.layout = ['note-groups']
        options.per_page = 0
      } else if (!posts.length) options.per_page = 0
      const pages = await index.call({ config: { ...this.config, index_generator: options } }, { posts })
      for (const { data } of pages) {
        data.section = section
        if (path) data.title = section
      }
      return pages
    })
  }
})

hexo.extend.filter.register('before_generate', () => {
  // Keep overrides outside node_modules and use Stellar's existing layout and cards.
  for (const [view, file] of Object.entries({
    'note-groups': 'note-groups',
    '_partial/main/navbar/nav_tabs_blog': 'navigation',
    '_partial/sidebar/menu': 'profile',
    '_partial/widgets/directory': 'directory'
  })) {
    const template = readFileSync(join(hexo.base_dir, 'layout', file + '.ejs'), 'utf8')
    hexo.theme.setView(view + '.ejs', template)
  }
  const { config, theme } = hexo
  theme.config.logo.title = `[{config.title}](${config.root})`
  theme.config.structured_data.sameAs = [config.contact.github, config.contact.linkedin].filter(Boolean)
})

hexo.extend.filter.register('template_locals', locals => {
  locals.page.search = { placeholder: 'Search', ...locals.page.search }
  if (locals.page.layout === 'post') {
    locals.page.nav_tabs = true
    if (headings.has(locals.page.path)) locals.page.h1 = headings.get(locals.page.path)
  }
  return locals
})

// Stellar otherwise rewrites recent dates as relative times, including minutes.
hexo.extend.filter.register('after_render:html', html =>
  html.replaceAll('<span class="cap" id="post-meta">', '<span class="cap post-date">'))

// Stellar prepends root itself when it creates search.json.
hexo.extend.filter.register('post_permalink', path => path.replace(/^\//, ''), 20)

const siteUrl = path => url_for.call(hexo, path)
hexo.config.avatar = siteUrl(hexo.config.avatar)
hexo.extend.injector.register('head_end', () =>
  `<link rel="stylesheet" href="${siteUrl('css/stellar-custom.css')}">`)

// Resolve the original PDF link at render time, leaving the article text untouched.
hexo.extend.filter.register('before_post_render', data => {
  if (data.slug !== 'nonlinear-optimization') return data
  data.content = data.content.replace(/\]\(\/[^/()\s]+\/(attachments\/[^()\s]+)\)/g,
    (_, file) => '](' + siteUrl(file) + ')')
  return data
})
