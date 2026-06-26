<script lang="ts" setup>
interface Props {
  label: string
  value: number | string
  icon: string
  color?: string
}

defineProps<Props>()
</script>

<template>
  <div class="stat-card">
    <span class="stat-icon">{{ icon }}</span>
    <div class="stat-content">
      <span class="stat-value">{{ value }}</span>
      <span class="stat-label">{{ label }}</span>
    </div>
  </div>
</template>

<style scoped>
.stat-card {
  background: #161B22;
  border: 1px solid #30363D;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.stat-card:hover {
  border-color: #58A6FF;
  transform: translateY(-2px);
}

.stat-icon {
  font-size: 24px;
}

.stat-content {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 24px;
  font-weight: 700;
  color: #E6EDF3;
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: #8B949E;
  margin-top: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
</style>