<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import background from './assets/world-map-hero.webp'

interface HeroContent {
  eyebrow: string
  title: string[]
  description: string[]
  action: { text: string; link: string }
  routes: { text: string; detail: string; link: string }[]
}

const props = defineProps<{ hero: HeroContent }>()
const hasLongTitle = computed(() => props.hero.title.some(line => line.length > 6))
</script>

<template>
  <section
    class="world-map-hero"
    :class="{ 'world-map-hero--long': hasLongTitle }"
    aria-labelledby="world-map-hero-title"
  >
    <img
      class="world-map-hero__image"
      :src="background"
      width="1536"
      height="1024"
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      decoding="async"
    >
    <div class="world-map-hero__copy">
      <p class="world-map-hero__eyebrow">{{ hero.eyebrow }}</p>
      <h1 id="world-map-hero-title" class="world-map-hero__title">
        <span v-for="line in hero.title" :key="line">{{ line }}</span>
      </h1>
      <p class="world-map-hero__description">
        <span v-for="line in hero.description" :key="line">{{ line }}</span>
      </p>
      <a class="world-map-hero__start" :href="withBase(hero.action.link)">
        {{ hero.action.text }}<span aria-hidden="true">→</span>
      </a>
    </div>
    <nav class="world-map-hero__routes" aria-label="三个阅读入口">
      <a v-for="route in hero.routes" :key="route.link" :href="withBase(route.link)">
        <span class="world-map-hero__route-name">{{ route.text }}</span>
        <span class="world-map-hero__route-detail">{{ route.detail }}</span>
      </a>
    </nav>
  </section>
</template>

<style scoped>
.world-map-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: clamp(560px, 52vw, 760px);
  background: linear-gradient(110deg, #dedede, #c4c4c4);
  color: #202020;
  color-scheme: light;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
}

.world-map-hero__image {
  position: absolute;
  inset: 0 auto 0 50%;
  z-index: -1;
  /* Keep the doorway and path at the approved scale as the viewport widens. */
  width: min(100%, 1440px);
  height: 100%;
  transform: translateX(-50%);
  object-fit: cover;
  object-position: 80% 0%;
  mask-image: linear-gradient(
    to right,
    transparent,
    #000 clamp(0px, calc((100vw - 1440px) / 4), 120px),
    #000 calc(100% - clamp(0px, calc((100vw - 1440px) / 8), 60px)),
    transparent
  );
}

.world-map-hero__copy {
  position: absolute;
  top: 28%;
  left: max(6%, calc((100% - 1440px) / 2 + 86.4px));
  width: min(40%, 576px);
}

.world-map-hero__eyebrow {
  margin: 0 0 22px;
  font-size: 12px;
  line-height: 1.5;
  letter-spacing: .14em;
}

.world-map-hero__title {
  margin: 0;
  font-size: clamp(44px, 4.2vw, 64px);
  font-weight: 500;
  line-height: 1.18;
  letter-spacing: -.05em;
}

.world-map-hero__title span,
.world-map-hero__description span {
  display: block;
}

.world-map-hero--long .world-map-hero__title {
  font-size: clamp(32px, 3.2vw, 48px);
}

.world-map-hero__description {
  max-width: 310px;
  margin: 26px 0 24px;
  color: #181818;
  font-size: 14px;
  line-height: 1.9;
}

.world-map-hero__start {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  min-height: 44px;
  border-bottom: 1px solid currentColor;
  color: inherit;
  font-size: 14px;
  text-decoration: none;
}

.world-map-hero__start span {
  font-size: 21px;
  font-weight: 400;
}

.world-map-hero__routes {
  position: absolute;
  bottom: 28px;
  left: max(6%, calc((100% - 1440px) / 2 + 86.4px));
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  width: min(40%, 576px);
  border-top: 1px solid #20202040;
}

.world-map-hero__routes a {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  min-height: 54px;
  color: inherit;
  font-size: 13px;
  text-decoration: none;
}

.world-map-hero__route-detail {
  color: #181818;
  font-size: 11px;
}

.world-map-hero__start:hover,
.world-map-hero__routes a:hover .world-map-hero__route-name {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.world-map-hero a:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 5px;
}

@media (max-width: 720px) {
  .world-map-hero {
    /* VitePress already provides the header used by the study's mobile layout. */
    min-height: 768px;
    background: #dfdfdf;
  }

  .world-map-hero__image {
    inset: auto 0 70px;
    width: 100%;
    height: 400px;
    transform: none;
    object-position: 90% 50%;
    mask-image: linear-gradient(to bottom, transparent, #000 10%, #000 80%, transparent);
  }

  .world-map-hero__copy {
    position: relative;
    top: auto;
    left: auto;
    width: auto;
    margin: 0 24px;
    padding-top: 56px;
  }

  .world-map-hero__eyebrow {
    margin-bottom: 20px;
    font-size: 11px;
  }

  .world-map-hero__title {
    font-size: clamp(35px, 10vw, 48px);
  }

  .world-map-hero--long .world-map-hero__title {
    font-size: clamp(29px, 8.4vw, 38px);
  }

  .world-map-hero__description {
    max-width: 290px;
    margin: 24px 0 22px;
    font-size: 13px;
  }

  .world-map-hero__start {
    font-size: 13px;
  }

  .world-map-hero__routes {
    right: 24px;
    bottom: 0;
    left: 24px;
    gap: 8px;
    width: auto;
  }

  .world-map-hero__routes a {
    min-height: 76px;
    font-size: 12px;
  }
}
</style>
