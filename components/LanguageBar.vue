<script lang="ts" setup>
import {computed} from 'vue'

interface Language {
  name: string
  count: number
}

interface Props {
  languages: Language[]
}

const props = defineProps<Props>()

const colors: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python: '#3572A5',
  PHP: '#4F5D95',
  Vue: '#41B883',
  Go: '#00ADD8',
  Rust: '#DEA584',
  CSS: '#563D7C',
  HTML: '#E34C26',
  Java: '#B07219',
  SQL: '#e38c00',
}

const getColor = (lang: string) => colors[lang] || '#8B949E'

const total = computed(() => props.languages.reduce((acc, l) => acc + l.count, 0))
const withPercent = computed(() =>
    props.languages.map(l => ({
      ...l,
      percent: ((l.count / total.value) * 100).toFixed(1),
    }))
)
</script>

<template>
  <div class="language-bar-wrapper">
    <div class="bar">
      <div
          v-for="lang in withPercent"
          :key="lang.name"
          :style="{ width: `${lang.percent}%`, background: getColor(lang.name) }"
          :title="`${lang.name}: ${lang.percent}%`"
          class="bar-segment"
      />
    </div>
    <div class="legend">
      <div v-for="lang in withPercent" :key="lang.name" class="legend-item">
        <span :style="{ background: getColor(lang.name) }" class="legend-dot" />
        <span class="legend-name">{{ lang.name }}</span>
        <span class="legend-percent">{{ lang.percent }}%</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.language-bar-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bar {
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
}

.bar-segment {
  border-radius: 2px;
  transition: opacity 0.2s;
}

.bar-segment:hover {
  opacity: 0.8;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.legend-name {
  font-size: 12px;
  color: #8B949E;
}

.legend-percent {
  font-size: 12px;
  color: #6E7681;
}
</style>