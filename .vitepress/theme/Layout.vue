<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { onMounted } from 'vue'
import Giscus from './Giscus.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()

onMounted(() => {
  const el = document.getElementById('copyrightYear')
  if (el) el.textContent = new Date().getFullYear()

  // 兜底：如果翻译容器还没渲染出内容，且脚本已加载完成，则主动初始化
  const translateEl = document.getElementById('google_translate_element')
  if (
    translateEl &&
    !translateEl.hasChildNodes() &&
    typeof window.googleTranslateElementInit === 'function' &&
    window.google?.translate?.TranslateElement
  ) {
    window.googleTranslateElementInit()
  }
})
</script>

<template>
  <div id="google_translate_element"></div>
  <Layout>
    <template #doc-after>
      <Giscus v-if="frontmatter.layout !== 'page' && frontmatter.comment !== false" />
    </template>

    <template #not-found>
      <div class="custom-404">
        <h1 class="custom-404-title">啊咧，你访问的页面似乎不存在</h1>

        <div class="custom-404-image-wrap">
          <img
            class="custom-404-image"
            src="https://res.u4nk.top/404.svg"
            alt="404 页面未找到"
          />
        </div>

        <div class="custom-404-actions">
          <a class="custom-404-btn" href="https://www.u4nk.top">前往全站地图</a>
          <a class="custom-404-btn primary" href="/">返回首页</a>
        </div>
      </div>
    </template>
  </Layout>
</template>

<style>
#google_translate_element {
  display: none;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 8px 24px 0;
  background-color: var(--vp-c-bg);
  overflow-x: auto;
}

/* 还原 Google 翻译条为单行紧凑布局，禁止换行 */
#google_translate_element .goog-te-gadget {
  display: flex !important;
  align-items: center;
  flex-wrap: nowrap !important;
  white-space: nowrap !important;
  gap: 6px;
  font-family: Arial, sans-serif !important;
  font-size: 11px !important;
  line-height: 1.2 !important;
  color: var(--vp-c-text-2) !important;
}

#google_translate_element .goog-te-gadget > div {
  display: inline-flex !important;
  align-items: center;
  flex-shrink: 0;
}

#google_translate_element .goog-te-gadget span {
  display: inline-flex !important;
  align-items: center;
  white-space: nowrap !important;
}

/* 撤销 VitePress 的 img { display: block }，防止图标换行 */
#google_translate_element img {
  display: inline-block !important;
  vertical-align: middle !important;
  margin: 0 2px !important;
  max-width: none !important;
}

#google_translate_element a.goog-logo-link,
#google_translate_element a.goog-logo-link:visited {
  display: inline-flex !important;
  align-items: center;
  white-space: nowrap !important;
  color: var(--vp-c-text-2) !important;
  text-decoration: none !important;
  font-weight: bold !important;
}

/* 还原浏览器原生复古下拉框样式（边框 + 箭头 + 背景） */
#google_translate_element select.goog-te-combo {
  appearance: auto !important;
  -webkit-appearance: menulist !important;
  -moz-appearance: menulist !important;
  display: inline-block !important;
  width: auto !important;
  min-width: 140px;
  max-width: 180px;
  height: 24px !important;
  margin: 0 !important;
  padding: 1px 4px !important;
  font-size: 13px !important;
  font-family: inherit !important;
  color: #000000 !important;
  background-color: #ffffff !important;
  border: 1px solid #767676 !important;
  border-radius: 3px !important;
  vertical-align: middle !important;
  cursor: pointer;
}

/* 防止翻译条与 VitePress 顶部导航栏重叠 */
#google_translate_element + .Layout .VPNav {
  position: sticky;
  top: 0;
}

@media (min-width: 960px) {
  #google_translate_element + .Layout .VPNavBar:not(.home) .content-body {
    background-color: var(--vp-c-bg);
  }
}
  /* 萌ICP备案号：独立换行，字号略小于默认 14px 版权文字 */
.VPFooter .moe-icp {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  opacity: 0.85;
}

.VPFooter .moe-icp a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease, opacity 0.2s ease;
}

.VPFooter .moe-icp a:hover {
  color: var(--vp-c-brand-1);
  opacity: 1;
  text-decoration: underline;
}
</style>

<style scoped>
.custom-404 {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 24px 96px;
  text-align: center;
}

.custom-404-title {
  margin: 0 0 24px;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.custom-404-image-wrap {
  max-width: 480px;
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  margin-bottom: 32px;
}

.custom-404-image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 16px;
}

.custom-404-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}

.custom-404-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 24px;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg-soft);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.custom-404-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.custom-404-btn.primary {
  background-color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #ffffff;
}

.custom-404-btn.primary:hover {
  background-color: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #ffffff;
}
</style>
