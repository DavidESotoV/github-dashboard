<script lang="ts" setup>
import TerminalHero from '../../components/TerminalHero.vue'
import StatCard from '../../components/StatCard.vue'
import LanguageBar from '../../components/LanguageBar.vue'
import RepoCard from '../../components/RepoCard.vue'

const { data: profile, pending: profilePending } = await useFetch('/api/github/profile')
const { data: repos, pending: reposPending } = await useFetch('/api/github/repos')
const { data: stats, pending: statsPending } = await useFetch('/api/github/stats')
</script>

<template>
  <div class="dashboard">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div
        v-if="profilePending"
        class="skeleton-avatar"
      />
      <template v-else-if="profile">
        <img
          :alt="profile.name"
          :src="profile.avatar_url"
          class="avatar"
        >
        <h1 class="profile-name">
          {{ profile.name }}
        </h1>
        <span class="profile-login font-mono">@{{ profile.login }}</span>
        <p
          v-if="profile.bio"
          class="profile-bio"
        >
          {{ profile.bio }}
        </p>

        <div class="profile-meta">
          <span v-if="profile.company">🏢 {{ profile.company }}</span>
          <span v-if="profile.location">📍 {{ profile.location }}</span>
          <a
            v-if="profile.blog"
            :href="profile.blog"
            rel="noopener noreferrer"
            target="_blank"
          >
            🔗 {{ profile.blog }}
          </a>
        </div>

        <a
          :href="profile.html_url"
          class="github-btn"
          rel="noopener noreferrer"
          target="_blank"
        >
          View on GitHub
        </a>
      </template>
    </aside>

    <!-- Main content -->
    <main class="main">
      <!-- Terminal Hero -->
      <section
        v-if="profile"
        class="section"
      >
        <TerminalHero
          :bio="profile.bio || ''"
          :location="profile.location || ''"
          :login="profile.login"
          :name="profile.name"
        />
      </section>

      <!-- Stats -->
      <section class="section">
        <h2 class="section-title font-mono">
          // stats
        </h2>
        <div
          v-if="statsPending"
          class="stats-grid"
        >
          <div
            v-for="i in 4"
            :key="i"
            class="skeleton-card"
          />
        </div>
        <div
          v-else-if="stats"
          class="stats-grid"
        >
          <StatCard
            :value="stats.totalRepos"
            icon="📦"
            label="Repositories"
          />
          <StatCard
            :value="stats.totalStars"
            icon="⭐"
            label="Total Stars"
          />
          <StatCard
            :value="stats.followers"
            icon="👥"
            label="Followers"
          />
          <StatCard
            :value="stats.following"
            icon="👣"
            label="Following"
          />
        </div>
      </section>

      <!-- Languages -->
      <section
        v-if="stats?.languages?.length"
        class="section"
      >
        <h2 class="section-title font-mono">
          // languages
        </h2>
        <div class="card">
          <LanguageBar :languages="stats.languages" />
        </div>
      </section>

      <!-- Repos -->
      <section class="section">
        <h2 class="section-title font-mono">
          // recent repositories
        </h2>
        <div
          v-if="reposPending"
          class="repos-grid"
        >
          <div
            v-for="i in 6"
            :key="i"
            class="skeleton-card tall"
          />
        </div>
        <div
          v-else-if="repos"
          class="repos-grid"
        >
          <RepoCard
            v-for="repo in repos"
            :key="repo.id"
            :description="repo.description"
            :forks="repo.forks_count"
            :language="repo.language"
            :name="repo.name"
            :stars="repo.stargazers_count"
            :updated-at="repo.updated_at"
            :url="repo.html_url"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.dashboard {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 100vh;
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
  gap: 32px;
}

.sidebar {
  position: sticky;
  top: 32px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.avatar {
  width: 100%;
  border-radius: 50%;
  border: 2px solid #30363D;
}

.profile-name {
  font-size: 20px;
  font-weight: 600;
  color: #E6EDF3;
  margin: 0;
}

.profile-login {
  font-size: 14px;
  color: #8B949E;
}

.profile-bio {
  font-size: 14px;
  color: #8B949E;
  line-height: 1.6;
  margin: 4px 0;
}

.profile-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: #8B949E;
}

.profile-meta a {
  color: #58A6FF;
  text-decoration: none;
}

.github-btn {
  display: block;
  text-align: center;
  background: #21262D;
  border: 1px solid #30363D;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 14px;
  color: #E6EDF3;
  text-decoration: none;
  transition: border-color 0.2s, background 0.2s;
}

.github-btn:hover {
  border-color: #58A6FF;
  background: #161B22;
}

.main {
  display: flex;
  flex-direction: column;
  gap: 32px;
  min-width: 0;
}

.section-title {
  font-size: 14px;
  color: #58A6FF;
  margin: 0 0 16px;
  letter-spacing: 0.05em;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.repos-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.card {
  background: #161B22;
  border: 1px solid #30363D;
  border-radius: 8px;
  padding: 20px;
}

.skeleton-avatar {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #21262D;
  animation: pulse 1.5s ease-in-out infinite;
}

.skeleton-card {
  height: 80px;
  border-radius: 8px;
  background: #161B22;
  border: 1px solid #30363D;
  animation: pulse 1.5s ease-in-out infinite;
}

.skeleton-card.tall {
  height: 120px;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
  }

  .stats-grid,
  .repos-grid {
    grid-template-columns: 1fr;
  }
}
</style>
