<script setup lang="ts">
const links = [
  { to: '/', label: 'Accueil' },
  { to: '/#histoire', label: 'À propos' },
  { to: '/#prestations', label: 'Prestations' },
  { to: '/#contact', label: 'Contact' }
]
</script>

<template>
  <header class="header">
    <div class="header__bar container">
      <NuxtLink to="/" class="header__logo">
        Atelier Capillaire
      </NuxtLink>

      <nav class="header__nav">
        <ul>
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to" class="header__link" active-class="is-active">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid var(--line);
}

.header__bar {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 1.5rem;
  padding-block: 1.3rem;
}

.header__logo {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.15rem;
  letter-spacing: 0.01em;
  color: var(--ink);
  white-space: nowrap;
}

.header__nav {
  display: flex;
  justify-content: center;
}

.header__nav ul {
  display: flex;
  align-items: center;
  gap: 2.1rem;
}

.header__link {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
  position: relative;
  padding-bottom: 3px;
  transition: color 0.25s ease;
}
.header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 100%;
  bottom: 0;
  height: 1px;
  background: var(--ink);
  transition: right 0.3s ease;
}
.header__link:hover,
.header__link.is-active {
  color: var(--ink);
}
.header__link:hover::after,
.header__link.is-active::after {
  right: 0;
}

@media (max-width: 860px) {
  .header__bar {
    grid-template-columns: 1fr;
    row-gap: 0.9rem;
    justify-items: center;
  }
  .header__nav ul {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.9rem 1.5rem;
  }
}
</style>
