<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import curriculum from '../brand-learning.json'

type WorkId = keyof typeof curriculum.work
type QuestionId = keyof typeof curriculum.guide.questions
type Option = { label: string; question?: string; work?: string }
const start = curriculum.guide.start as QuestionId
const questionId = ref<QuestionId>(start)
const history = ref<QuestionId[]>([])
const destinationId = ref<WorkId | null>(null)
const question = computed(() => curriculum.guide.questions[questionId.value])
const options = computed(() => question.value.options as Option[])
const destination = computed(() => destinationId.value ? curriculum.work[destinationId.value] : null)
function choose(option: Option) {
  if (option.work) destinationId.value = option.work as WorkId
  else if (option.question) {
    history.value.push(questionId.value)
    questionId.value = option.question as QuestionId
  }
}
function restart() { questionId.value = start; history.value = []; destinationId.value = null }
function back() {
  if (destinationId.value) destinationId.value = null
  else { const previous = history.value.pop(); if (previous) questionId.value = previous }
}
</script>

<template>
  <section class="brand-guide" aria-label="按当前问题选择工作">
    <div aria-live="polite" aria-atomic="true">
      <template v-if="!destination">
        <p class="brand-guide-question">{{ question.prompt }}</p>
        <p class="brand-guide-hint">{{ question.hint }}</p>
        <div class="brand-guide-options">
          <button v-for="option in options" :key="option.label" type="button" @click="choose(option)">{{ option.label }}</button>
        </div>
      </template>
      <template v-else>
        <p class="brand-guide-hint">可以开展的工作</p>
        <p class="brand-guide-question">{{ destination.title }}</p>
        <p>{{ destination.summary }}</p>
        <dl>
          <dt>带上什么</dt><dd>{{ destination.input }}</dd>
          <dt>形成什么</dt><dd>{{ destination.output }}</dd>
          <dt>怎样判断本轮材料够不够</dt><dd>{{ destination.ready }}</dd>
        </dl>
        <a class="brand-guide-destination" :href="withBase(destination.link)">进入这项工作 →</a>
      </template>
    </div>
    <div v-if="history.length || destination" class="brand-guide-actions">
      <button type="button" @click="back">返回刚才的问题</button>
      <button type="button" @click="restart">重新选择问题</button>
    </div>
  </section>
</template>

<style scoped>
.brand-guide { margin: 24px 0; padding: 24px; border: 1px solid var(--vp-c-divider); border-left: 3px solid var(--vp-c-brand-1); border-radius: 6px; background: var(--vp-c-bg-soft); }
.brand-guide-question { font-size: 20px; line-height: 1.65; font-weight: 600; margin-top: 0; }
.brand-guide-hint { font-size: 14px; color: var(--vp-c-text-2); }
.brand-guide-options { display: grid; gap: 10px; margin-top: 20px; }
.brand-guide-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--vp-c-divider); }
.brand-guide button { cursor: pointer; padding: 10px 13px; border: 1px solid var(--vp-c-divider); border-radius: 4px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font: inherit; font-size: 14px; text-align: left; line-height: 1.7; }
.brand-guide button:hover { border-color: var(--vp-c-brand-1); }
.brand-guide button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.brand-guide dt { margin-top: 12px; font-size: 14px; font-weight: 600; }
.brand-guide dd { margin: 4px 0 0; font-size: 14px; line-height: 1.8; }
.brand-guide-destination { display: inline-block; font-weight: 600; }
@media (max-width: 640px) { .brand-guide { padding: 18px; } .brand-guide-question { font-size: 18px; } }
</style>
