<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import RevisionFigure from './RevisionFigure.vue'
import curriculum from '../brand-learning.json'

const { frontmatter } = useData()
const route = useRoute()
const domains = [
  { prefixes: ['/brand-design/', ...curriculum.legacyPrefixes], name: '品牌设计', link: '/brand-design/' },
  { prefixes: ['/aesthetics/'], name: '艺术基础', link: '/aesthetics/' },
  { prefixes: ['/thought/', '/distillation/'], name: '思想', link: '/thought/' },
  { prefixes: ['/engineering/', '/modeling/', '/design/', '/implementation/', '/operation/', '/evolution/', '/engineering-collab/', '/themes/', '/book-guides/'], name: '工程', link: '/engineering/' },
  { prefixes: ['/worldview/'], name: '世界观', link: '/worldview/' },
  { prefixes: ['/meta/brand-vi-research/'], name: '品牌研究', link: '/meta/brand-vi-research/' },
  { prefixes: ['/meta/aesthetics-research/'], name: '美学研究', link: '/meta/aesthetics-research/' },
  { prefixes: ['/meta/git-workflow/'], name: 'Git约定', link: '/meta/git-workflow/' },
  { prefixes: ['/meta/writing-style/'], name: '写作约定', link: '/meta/writing-style/' },
  { prefixes: ['/meta/evolution-log/'], name: '演进记录', link: '/meta/evolution-log/' },
  { prefixes: ['/meta/ai-collaboration/'], name: '协作约定', link: '/meta/ai-collaboration/' },
  { prefixes: ['/meta/'], name: '研究与维护', link: '' },
]
const domain = computed(() => domains.find(d => d.prefixes.some(prefix => route.path.startsWith(prefix))))
const date = computed(() => {
  const value = frontmatter.value.last_updated
  if (!value) return ''
  const text = value instanceof Date ? value.toISOString() : String(value)
  return /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0,10) : ''
})
</script>

<template>
  <div class="revision-context">
    <span><a :href="withBase('/')">World Map</a><template v-if="domain"> / <a v-if="domain.link" :href="withBase(domain.link)">{{ domain.name }}</a><span v-else>{{ domain.name }}</span></template></span>
    <span v-if="date">整理于 <time :datetime="date">{{ date }}</time></span>
  </div>
  <div v-if="frontmatter.revisionTopic" class="revision-topic" data-topic-figure>
    <div><p class="revision-eyebrow">{{ frontmatter.revisionTopic.label }}</p><p class="revision-topic-statement">{{ frontmatter.revisionTopic.statement }}</p></div>
    <RevisionFigure :variant="frontmatter.revisionTopic.variant" />
  </div>
</template>
