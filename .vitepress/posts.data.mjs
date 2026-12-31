import { createContentLoader } from 'vitepress'

export default createContentLoader('posts/*.md', {
  transform(raw) {
    return raw
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title || url.replace('/posts/', ''),
        url,
        date: frontmatter.date ? new Date(frontmatter.date) : new Date(0),
        dateText: frontmatter.date
          ? new Date(frontmatter.date).toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit'
            })
          : '',
        category: frontmatter.category || '未分类',
        cover: frontmatter.cover || ''
      }))
      .sort((a, b) => b.date - a.date)
  }
})
