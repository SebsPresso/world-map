import type { Theme } from 'vitepress'
import { MermaidTheme } from '@unify-js/vitepress-mermaid'
import '@unify-js/vitepress-mermaid/style.css'
import Layout from './Layout.vue'
import BrandWorkLinks from './BrandWorkLinks.vue'
import BrandDecisionGuide from './BrandDecisionGuide.vue'
import './home.css'
import './revision.css'

export default {
  extends: MermaidTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('BrandWorkLinks', BrandWorkLinks)
    app.component('BrandDecisionGuide', BrandDecisionGuide)
  },
} satisfies Theme
