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
})
</script>

<template>
  <div id="google_translate_element"></div>
  <Layout>
    <template #doc-after>
      <Giscus v-if="frontmatter.layout !== 'page' && frontmatter.comment !== false" />
    </template>
  </Layout>
</template>
