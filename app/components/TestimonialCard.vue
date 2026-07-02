<script setup lang="ts">
defineProps<{
  quote: string
  author: string
}>()
</script>

<template>
  <figure class="testimonial" v-reveal>
    <span class="testimonial__mark" aria-hidden="true">&ldquo;</span>
    <blockquote class="testimonial__quote">{{ quote }}</blockquote>
    <figcaption class="testimonial__author">— {{ author }}</figcaption>
  </figure>
</template>

<style scoped>
.testimonial {
  margin: 0;
  padding: 2.2rem 2rem;
  background: var(--paper-dim);
  border: 1px solid var(--line);
  border-radius: 2px;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.testimonial__mark {
  font-family: var(--font-script);
  font-style: italic;
  font-size: 3.2rem;
  line-height: 1;
  color: var(--ink);
  opacity: 0.35;
  margin-bottom: 0.5rem;
}

.testimonial__quote {
  margin: 0 0 1.4rem;
  font-family: var(--font-script);
  font-style: italic;
  font-weight: 500;
  font-size: 1.3rem;
  line-height: 1.5;
  color: var(--ink);
  flex: 1;
}

.testimonial__author {
  font-size: 0.8rem;
  letter-spacing: 0.05em;
  color: var(--ink-faint);
  text-transform: uppercase;
}
</style>
