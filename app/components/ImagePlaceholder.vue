<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    ratio?: string
    icon?: 'scissors' | 'portrait' | 'map' | 'leaf'
    flat?: boolean
    src?: string
    alt?: string
  }>(),
  {
    label: 'Photo à venir',
    ratio: '4 / 5',
    icon: 'scissors',
    flat: false,
    src: undefined,
    alt: undefined
  }
)
</script>

<template>
  <div class="placeholder" :class="{ 'is-flat': flat }" :style="{ aspectRatio: ratio }">
    <img v-if="src" :src="src" :alt="alt || label" class="placeholder__img" />
    <div v-else-if="flat" class="placeholder__frame placeholder__frame--flat" />
    <div v-else class="placeholder__frame">
      <svg
        v-if="icon === 'scissors'"
        class="placeholder__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.3"
      >
        <circle cx="6" cy="6" r="2.4" />
        <circle cx="6" cy="18" r="2.4" />
        <path d="M20 5 8.5 12 20 19M8.5 12 4.5 9.7M8.5 12l-4 4.3" />
      </svg>
      <svg
        v-else-if="icon === 'portrait'"
        class="placeholder__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.3"
      >
        <circle cx="12" cy="8.5" r="3.6" />
        <path d="M4.5 20c1.4-3.8 4.2-5.7 7.5-5.7s6.1 1.9 7.5 5.7" />
      </svg>
      <svg
        v-else-if="icon === 'map'"
        class="placeholder__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.3"
      >
        <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.3" />
      </svg>
      <svg
        v-else
        class="placeholder__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.3"
      >
        <path d="M4 20c8-1 13-6 15-15-9 1-14 6-15 15Z" />
        <path d="M6 18c3-4 6-7 12-11" />
      </svg>
      <span class="placeholder__label">{{ label }}</span>
    </div>
  </div>
</template>

<style scoped>
.placeholder {
  width: 100%;
  border-radius: 2px;
  overflow: hidden;
}

.placeholder__frame {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  background: var(--paper-deep);
  border: 1px solid var(--line-strong);
}

.placeholder__frame--flat {
  background: #ece5d8;
  border: none;
}

.placeholder__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.placeholder__icon {
  width: 30px;
  height: 30px;
  color: var(--ink-faint);
}

.placeholder__label {
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-faint);
  text-align: center;
  padding-inline: 1rem;
}
</style>
