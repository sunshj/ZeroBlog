<template>
  <DashboardContentPageEditor :files="files">
    <template #preview="{ contents, loading }">
      <div v-if="loading" class="h-full w-full flex-center">
        <Icon name="lucide:loader-circle" :size="20" class="animate-spin text-gray-400" />
      </div>
      <DashboardMarkdownPreview
        v-else
        :content="contents[pagePath] ?? ''"
        :data-sources="previewDataSources(contents[dataPath] ?? '')"
      />
    </template>
  </DashboardContentPageEditor>
</template>

<script lang="ts" setup>
import { parseFrontMatter } from 'remark-mdc'
import type { PreviewDataSources } from '~/composables/preview-data'

definePageMeta({
  menu: {
    label: '友链',
    order: 4,
    icon: 'lucide:link',
    page: '/friends'
  },
  layout: 'dashboard'
})

useHead({
  title: 'Dashboard - 友链'
})

const dataPath = 'content/data/friends.yaml'
const pagePath = 'content/friends.md'

const files = [
  { path: dataPath, lang: 'yaml' },
  {
    path: pagePath,
    lang: 'markdown',
    template: `---
title: 友链
path: /friends
ogImage: true
comment: true
---
`
  }
]

function previewDataSources(content: string): PreviewDataSources {
  if (!content) return {}

  try {
    const { data } = parseFrontMatter(`---\n${content}\n---`)

    return data ? { friends: data as Record<string, unknown> } : {}
  } catch {
    return {}
  }
}
</script>
