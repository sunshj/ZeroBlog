<template>
  <DashboardContentPageEditor :files="files">
    <template #preview="{ contents, loading }">
      <div v-if="loading" class="h-full w-full flex-center">
        <Icon name="lucide:loader-circle" :size="20" class="animate-spin text-gray-400" />
      </div>
      <DashboardMarkdownPreview v-else :content="contents[pagePath] ?? ''" />
    </template>
  </DashboardContentPageEditor>
</template>

<script lang="ts" setup>
definePageMeta({
  menu: {
    label: '关于',
    order: 5,
    icon: 'lucide:circle-user-round',
    page: '/about'
  },
  layout: 'dashboard'
})

useHead({
  title: 'Dashboard - 关于'
})

const pagePath = 'content/about.md'

const files = [
  {
    path: pagePath,
    lang: 'markdown',
    template: `---
title: 关于
path: /about
ogImage: true
comment: true
center: true
---
`
  }
]
</script>
