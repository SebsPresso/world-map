<script setup lang="ts">
withDefaults(defineProps<{ variant?: string }>(), { variant: 'home' })
</script>

<template>
  <svg class="revision-figure" viewBox="0 0 640 560" fill="none" aria-hidden="true" focusable="false">
    <template v-if="variant === 'home'">
      <path d="M210 0H640V560H210V452H495V226H210Z" class="revision-figure__field" />
      <path d="M60 120H520V490H60Z" class="revision-figure__past" />
      <path d="M110 88H560V520H110Z" class="revision-figure__past" />
      <path d="M162 56H610V552" class="revision-figure__current" />
      <path d="M92 168H170M92 193H152M92 218H162M92 243H138" class="revision-figure__current" />
      <circle cx="210" cy="452" r="10" fill="currentColor" />
    </template>
    <template v-else-if="variant === 'aesthetics'">
      <path d="M210 60H570V470H210Z" class="revision-figure__field" />
      <path d="M72 138H404V492H72Z M112 106H444V460H112Z" class="revision-figure__past" />
      <path d="M152 74H484V428H152Z" class="revision-figure__current" />
      <path d="M118 320H310V195H520" class="revision-figure__current" />
      <circle cx="310" cy="320" r="10" fill="currentColor" />
    </template>
    <template v-else-if="variant === 'thought'">
      <path d="M96 100H390V430H96Z" class="revision-figure__field" />
      <path d="M164 68H530V464H164Z M204 100H570V496H204Z" class="revision-figure__past" />
      <path d="M248 134H608V528H248Z M162 228H486 M162 268H414 M162 308H460" class="revision-figure__current" />
      <circle cx="248" cy="428" r="10" fill="currentColor" />
    </template>
    <template v-else>
      <path d="M340 64H600V486H340Z" class="revision-figure__field" />
      <path d="M52 116H288V458H52Z M92 84H328V426H92Z" class="revision-figure__past" />
      <path d="M132 52H368V394H132Z M368 160H554V262H368 M368 314H554V416H368" class="revision-figure__current" />
      <circle cx="368" cy="262" r="10" fill="currentColor" />
    </template>
  </svg>
</template>
