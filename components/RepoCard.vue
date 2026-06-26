<script lang="ts" setup>
interface Props {
  name: string
  description: string
  language: string
  stars: number
  forks: number
  url: string
  updatedAt: string
}

defineProps<Props>()

const languageColors: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python: '#3572A5',
  PHP: '#4F5D95',
  Vue: '#41B883',
  React: '#61DAFB',
  Go: '#00ADD8',
  Rust: '#DEA584',
  CSS: '#563D7C',
  HTML: '#E34C26',
  Java: '#B07219',
  SQL: '#e38c00',
}

const getColor = (lang: string) => languageColors[lang] || '#8B949E'

const timeAgo = (date: string) => {
  const diff = Date.now() - new Date(date).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}
</script>

<template>
  <a :href="url" class="repo-card" rel="noopener noreferrer" target="_blank">
    <div class="repo-header">
      <span class="repo-icon">📁</span>
      <span class="repo-name">{{ name }}</span>
    </div>
    <p class="repo-description">{{ description || 'No description provided.' }}</p>
    <div class="repo-footer">
      <span v-if="language" class="repo-language">
        <span :style="{ background: getColor(language) }" class="lang-dot" />
        {{ language }}
      </span>
      <span v-if="stars > 0" class="repo-stat">⭐ {{ stars }}</span>
      <span v-if="forks > 0" class="repo-stat">🍴 {{ forks }}</span>
      <span class="repo-updated">{{ timeAgo(updatedAt) }}</span>
    </div>
  </a>
</template>

<style scoped>
.repo-card {
  display: block;
  background: #161B22;
  border: 1px solid #30363D;
  border-radius: 8px;
  padding: 16px;
  text-decoration: none;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.repo-card:hover {
  border-color: #58A6FF;
  transform: translateY(-2px);
}

.repo-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.repo-icon {
  font-size: 14px;
}

.repo-name {
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  font-weight: 600;
  color: #58A6FF;
}

.repo-description {
  font-size: 13px;
  color: #8B949E;
  margin: 0 0 12px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.repo-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.repo-language {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #8B949E;
}

.lang-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.repo-stat {
  font-size: 12px;
  color: #8B949E;
}

.repo-updated {
  font-size: 12px;
  color: #6E7681;
  margin-left: auto;
}
</style>