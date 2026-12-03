<script setup lang="ts">
import { withBase } from 'vitepress'
import RevisionFigure from './RevisionFigure.vue'

interface Entry { title: string; label: string; description: string; link: string }
interface Domain { title: string; label: string; description: string; link: string; variant: string }
defineProps<{ home: { questions: Entry[]; domains: Domain[]; inquiries: Entry[] } }>()
</script>

<template>
  <main class="revision-home" data-brand-home>
    <section class="revision-hero" aria-labelledby="revision-title">
      <div class="revision-hero-copy">
        <p class="revision-eyebrow">感知 / 追问 / 实践</p>
        <h1 id="revision-title">建立自己的<br>理解。</h1>
        <p class="revision-intro">沿问题找到依据与方法，<br>把读到的知识带回理解与实践。</p>
        <a class="revision-start" href="#questions">从一个问题开始 <span aria-hidden="true">↗</span></a>
      </div>
      <div class="revision-hero-art"><RevisionFigure /><span>理解，在修订中生长。</span></div>
      <nav class="revision-routes" aria-label="学习与应用入口">
        <a v-for="domain in home.domains" :key="domain.link" :href="withBase(domain.link)">
          <span>{{ domain.title }} <i aria-hidden="true">↗</i></span><small>{{ domain.label }}</small>
        </a>
      </nav>
    </section>

    <section id="questions" class="revision-section" aria-labelledby="questions-title">
      <div class="revision-section-heading"><div><p class="revision-eyebrow">从问题进入 / START HERE</p><h2 id="questions-title">你正在想什么？</h2></div><a :href="withBase('/worldview/')">看看共同的基石 ↗</a></div>
      <div class="revision-question-grid">
        <a v-for="(entry, index) in home.questions" :key="entry.link" :href="withBase(entry.link)">
          <p class="revision-card-label"><span>0{{ index + 1 }} / {{ entry.label }}</span><span aria-hidden="true">↗</span></p>
          <h3>{{ entry.title }}</h3><p>{{ entry.description }}</p>
        </a>
      </div>
    </section>

    <section class="revision-section revision-domains" aria-labelledby="domains-title">
      <div class="revision-section-heading"><div><p class="revision-eyebrow">学习与应用 / LEARNING AND PRACTICE</p><h2 id="domains-title">从不同方向，接近同一个世界。</h2></div><p>世界观提供共同参照，<br>基础、应用与方法各自展开。</p></div>
      <div class="revision-domain-grid">
        <a v-for="domain in home.domains" :key="domain.link" :href="withBase(domain.link)">
          <div class="revision-domain-art"><RevisionFigure :variant="domain.variant" /></div>
          <p class="revision-card-label">{{ domain.label }} <span aria-hidden="true">↗</span></p><h3>{{ domain.title }}</h3><p>{{ domain.description }}</p>
        </a>
      </div>
    </section>

    <section class="revision-section" aria-labelledby="inquiries-title">
      <div class="revision-section-heading"><div><p class="revision-eyebrow">把问题继续展开 / INQUIRIES</p><h2 id="inquiries-title">从一条线索，走向新的联系。</h2></div></div>
      <div class="revision-inquiry-list">
        <a v-for="entry in home.inquiries" :key="entry.link" :href="withBase(entry.link)"><span class="revision-inquiry-label">{{ entry.label }}</span><div><h3>{{ entry.title }}</h3><p>{{ entry.description }}</p></div><span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="revision-colophon"><p class="revision-eyebrow">WORLD MAP / 持续修订的图谱</p><p>知识来自阅读，也来自尝试与修改。<br>沿着来源回看，带着新的问题继续。</p><a :href="withBase('/#关于-world-map')">了解这个项目 ↗</a></section>
  </main>
</template>
