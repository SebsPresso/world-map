<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import curriculum from '../brand-learning.json'

type WorkId = keyof typeof curriculum.work
const props = defineProps<{ current?: WorkId }>()
const findWork = (id: string) => curriculum.work[id as WorkId]
const currentWork = computed(() => props.current ? findWork(props.current) : null)
</script>

<template>
  <nav v-if="currentWork" class="brand-work-links" aria-label="根据所得选择后续工作">
    <p><strong>根据这次所得继续</strong></p>
    <ul>
      <li v-for="item in currentWork.next" :key="item.when">
        {{ item.when }}：<a :href="withBase(findWork(item.to).link)">{{ findWork(item.to).title }} →</a>
      </li>
    </ul>
    <a :href="withBase('/brand-design/learning-path')">重新定位当前问题</a>
  </nav>
  <div v-else class="brand-work-map">
    <section v-for="group in curriculum.groups" :key="group.title" :aria-label="group.title">
      <h3>{{ group.title }}</h3>
      <ul>
        <li v-for="id in group.items" :key="id">
          <a :href="withBase(findWork(id).link)"><strong>{{ findWork(id).title }}</strong></a>
          <p>{{ findWork(id).question }}</p>
          <p class="brand-work-output">带回：{{ findWork(id).output }}</p>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.brand-work-links { margin: 28px 0; padding: 18px 22px; border-left: 3px solid var(--vp-c-brand-1); background: var(--vp-c-bg-soft); border-radius: 6px; }
.brand-work-links p { margin-top: 0; }
.brand-work-links li { margin: 10px 0; line-height: 1.8; }
.brand-work-map ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.brand-work-map li { margin: 0; padding: 18px; border: 1px solid var(--vp-c-divider); border-radius: 6px; }
.brand-work-map p { font-size: 14px; line-height: 1.8; }
.brand-work-output { color: var(--vp-c-text-2); margin-bottom: 0; }
@media (max-width: 640px) { .brand-work-map ul { grid-template-columns: 1fr; } .brand-work-links { padding: 16px; } }
</style>
