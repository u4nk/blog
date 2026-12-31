<script setup>
import { useData, useRoute } from 'vitepress'
import { onMounted, ref, watch } from 'vue'

const { isDark } = useData()
const route = useRoute()
const container = ref(null)

function getTheme() {
  return isDark.value ? 'noborder_dark' : 'noborder_light'
}

function renderGiscus() {
  if (!container.value) return
  container.value.innerHTML = ''

  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', 'u4nk/blog')
  script.setAttribute('data-repo-id', 'R_kgDOWpI_4g')
  script.setAttribute('data-category', 'Announcements')
  script.setAttribute('data-category-id', 'DIC_kwDOWpI_4s4DO2PP')
  script.setAttribute('data-mapping', 'pathname')
  script.setAttribute('data-strict', '1')
  script.setAttribute('data-reactions-enabled', '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-input-position', 'top')
  script.setAttribute('data-theme', getTheme())
  script.setAttribute('data-lang', 'zh-CN')
  script.setAttribute('data-loading', 'lazy')

  container.value.appendChild(script)
}

onMounted(() => renderGiscus())
watch(() => route.path, () => renderGiscus())
watch(isDark, () => {
  const iframe = document.querySelector('iframe.giscus-frame')
  if (iframe?.contentWindow) {
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: getTheme() } } },
      'https://giscus.app'
    )
  }
})
</script>

<template>
  <div ref="container" class="giscus-wrapper" />
</template>
