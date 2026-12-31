<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import Giscus from './Giscus.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <div id="google_translate_element"></div>
  <Layout>
    <template #doc-after>
      <Giscus v-if="frontmatter.layout !== 'page' && frontmatter.comment !== false" />
    </template>
  </Layout>
</template>
