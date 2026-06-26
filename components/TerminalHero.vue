<script lang="ts" setup>
import {onMounted, ref} from 'vue'

interface Props {
  name: string
  bio: string
  location: string
  login: string
}

const props = defineProps<Props>()

const lines = [
  { prompt: '~', command: 'whoami', delay: 0 },
  { prompt: '~', command: props.name, delay: 800 },
  ...(props.bio ? [{ prompt: '~', command: 'cat bio.txt', delay: 1600 }, { prompt: '~', command: props.bio, delay: 2400 }] : []),
  { prompt: '~', command: 'pwd', delay: props.bio ? 3200 : 1600 },
  { prompt: '~', command: `📍 ${props.location}`, delay: props.bio ? 4000 : 2400 },
]

const visibleLines = ref<number[]>([])

onMounted(() => {
  lines.forEach((line, index) => {
    setTimeout(() => {
      visibleLines.value.push(index)
    }, line.delay)
  })
})
</script>

<template>
  <div class="terminal-window">
    <div class="terminal-header">
      <span class="dot red" />
      <span class="dot yellow" />
      <span class="dot green" />
      <span class="terminal-title">{{ login }} — bash</span>
    </div>
    <div class="terminal-body">
      <div
          v-for="(line, index) in lines"
          :key="index"
          :class="{ visible: visibleLines.includes(index) }"
          class="terminal-line"
      >
        <span class="prompt">{{ line.prompt }} $</span>
        <span class="command">{{ line.command }}</span>
      </div>
      <div class="terminal-cursor" />
    </div>
  </div>
</template>

<style scoped>
.terminal-window {
  background: #0D1117;
  border: 1px solid #30363D;
  border-radius: 8px;
  overflow: hidden;
  font-family: 'JetBrains Mono', monospace;
}

.terminal-header {
  background: #21262D;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot.red { background: #F78166; }
.dot.yellow { background: #E3B341; }
.dot.green { background: #3FB950; }

.terminal-title {
  color: #8B949E;
  font-size: 12px;
  margin-left: 8px;
}

.terminal-body {
  padding: 16px;
  min-height: 200px;
}

.terminal-line {
  display: flex;
  gap: 8px;
  font-size: 13px;
  margin-bottom: 6px;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.terminal-line.visible {
  opacity: 1;
  transform: translateY(0);
}

.prompt {
  color: #3FB950;
  user-select: none;
}

.command {
  color: #E6EDF3;
}

.terminal-cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background: #58A6FF;
  animation: blink 1s step-end infinite;
  vertical-align: middle;
  margin-top: 6px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>