<script setup>
import { computed, ref } from 'vue'
import { data as posts } from '../posts.data.mjs'

const activeCategory = ref('全部')

const categories = computed(() => {
  const set = new Set(posts.map((p) => p.category).filter(Boolean))
  return ['全部', ...Array.from(set)]
})

const filteredPosts = computed(() => {
  if (activeCategory.value === '全部') return posts
  return posts.filter((p) => p.category === activeCategory.value)
})
</script>

<template>
  <div class="post-dir">
    <h1 class="dir-title">u4nk's blog</h1>

    <div v-if="categories.length > 2" class="category-bar">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        class="category-chip"
        :class="{ active: activeCategory === cat }"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <div class="post-list">
      <a
        v-for="post in filteredPosts"
        :key="post.url"
        :href="post.url"
        class="md-post-card"
      >
        <img
          v-if="post.cover"
          :src="post.cover"
          :alt="post.title"
          class="post-cover"
          loading="lazy"
        />
        <div class="post-info">
          <div class="post-title">{{ post.title }}</div>
          <div class="post-meta">
            <span class="post-category">{{ post.category }}</span>
            <span v-if="post.dateText" class="post-date">{{ post.dateText }}</span>
          </div>
        </div>
      </a>
    </div>
  </div>
</template>
