import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: "u4nk's blog",
  description: "u4nk's blog",
  sitemap: {
  hostname: 'https://blog.u4nk.top'
},
  head: [
    ['link', { rel: 'icon', href: 'https://res.u4nk.top/h.png' }],
    ['meta', { name: 'baidu-site-verification', content: 'codeva-h5RsgsseLQ' }],
    [
      'script',
      {},
      `function googleTranslateElementInit() {
        try {
          const container = document.getElementById('google_translate_element');
          if (!container) return;
          container.style.display = 'block';
          new google.translate.TranslateElement(
            {
              pageLanguage: 'zh-CN',
              layout: google.translate.TranslateElement.InlineLayout.HORIZONTAL,
              autoDisplay: true
            },
            'google_translate_element'
          );
        } catch (e) {
          const container = document.getElementById('google_translate_element');
          if (container) container.style.display = 'none';
        }
      }`
    ],
    [
      'script',
      {
        src: 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit',
        async: '',
        onerror: "const el=document.getElementById('google_translate_element');if(el)el.style.display='none';"
      }
    ]
  ],
  themeConfig: {
    siteTitle: "u4nk's blog",
    logo: 'https://res.u4nk.top/h.png',
    nav: [
      { text: '目录', link: '/' },
      { text: '站点地图', link: 'https://www.u4nk.top' },
      { text: '后台', link: '/admin/', target: '_self' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/u4nk' }
    ],
    search: { provider: 'local' },
    footer: {
      message: '代码采用 <a href="https://opensource.org/licenses/MIT" target="_blank">MIT 协议</a> · 文章、媒体及分享文件采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank">CC BY-NC-SA 4.0</a>',
      copyright: '© <span id="copyrightYear">2026</span> u4nk · 个人名称、头像等个人信息保留所有权利<br><span class="moe-icp"><a href="https://icp.gov.moe/20271428.html" target="_blank" rel="noopener noreferrer">萌ICP备20271428号</a></span>'
    }
  }
})
