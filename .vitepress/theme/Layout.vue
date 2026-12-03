<script setup lang="ts">
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import WorldMapHero from './WorldMapHero.vue'
import RevisionHome from './RevisionHome.vue'
import RevisionContext from './RevisionContext.vue'

const { frontmatter } = useData()
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-before>
      <svg class="revision-signature" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M10 42V10H42M20 54V20H54V54Z" stroke="currentColor" stroke-width="4" /></svg>
    </template>
    <template #home-hero-before>
      <RevisionHome v-if="frontmatter.revisionHome" :home="frontmatter.revisionHome" />
      <WorldMapHero v-else-if="frontmatter.worldMapHero" :hero="frontmatter.worldMapHero" />
    </template>
    <template #doc-before><RevisionContext /></template>
    <template #doc-after>
      <details v-if="frontmatter.source" class="revision-provenance"><summary>本页依据与维护</summary><p>{{ frontmatter.source }}</p><p v-if="frontmatter.status">文档状态：{{ frontmatter.status === 'draft' ? '研究中' : frontmatter.status === 'mature' ? '已整理' : frontmatter.status }}<span v-if="frontmatter.confidence"> · 置信度 {{ frontmatter.confidence }}</span></p></details>
    </template>
    <template #layout-bottom><MermaidPreview /></template>
  </DefaultTheme.Layout>
</template>
