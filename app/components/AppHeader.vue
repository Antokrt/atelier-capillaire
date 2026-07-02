<script setup lang="ts">
const isOpen = ref(false)
const route = useRoute()

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/#histoire', label: 'À propos' },
  { to: '/#prestations', label: 'Prestations' },
  { to: '/#contact', label: 'Contact' }
]

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  }
)
</script>

<template>
  <header class="header">
    <div class="header__bar container">
      <NuxtLink to="/" class="header__logo">
        Atelier Capillaire
      </NuxtLink>

      <nav class="header__nav" :class="{ 'is-open': isOpen }">
        <ul>
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to" class="header__link" active-class="is-active">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <button
        class="header__burger"
        :class="{ 'is-open': isOpen }"
        aria-label="Ouvrir le menu"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <span />
        <span />
        <span />
      </button>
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
  grid-template-columns: auto 1fr auto;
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

.header__burger {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: transparent;
  padding: 0;
  gap: 4px;
  transition: border-color 0.25s ease, background 0.25s ease;
  flex-shrink: 0;
  justify-self: end;
}
.header__burger span {
  width: 15px;
  height: 1px;
  background: var(--ink);
  transition: transform 0.3s ease, opacity 0.2s ease, width 0.3s ease;
}
.header__burger span:nth-child(2) {
  width: 11px;
  align-self: flex-end;
  margin-right: 13px;
}
.header__burger:hover {
  border-color: var(--ink);
  background: var(--paper-dim);
}
.header__burger.is-open span:nth-child(1) {
  transform: translateY(5px) rotate(45deg);
  width: 15px;
}
.header__burger.is-open span:nth-child(2) {
  opacity: 0;
}
.header__burger.is-open span:nth-child(3) {
  transform: translateY(-5px) rotate(-45deg);
  width: 15px;
}

@media (max-width: 860px) {
  .header__nav {
    position: fixed;
    inset: 68px 0 0 0;
    background: var(--paper);
    padding: 2rem clamp(1.25rem, 4vw, 2.5rem);
    transform: translateX(100%);
    transition: transform 0.35s ease;
    overflow-y: auto;
    justify-content: flex-start;
  }
  .header__nav.is-open {
    transform: translateX(0);
  }
  .header__nav ul {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.4rem;
    width: 100%;
  }
  .header__link {
    font-size: 1rem;
  }
}
</style>
