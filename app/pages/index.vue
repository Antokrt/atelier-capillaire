<script setup lang="ts">
const philosophy = [
  {
    title: 'Diagnostic sur-mesure',
    text: 'Un diagnostic capillaire personnalisé avant chaque prestation, pour des choix qui vous ressemblent.'
  },
  {
    title: 'Produits engagés',
    text: 'Des produits professionnels à base d’ingrédients naturels, issus de marques éco-responsables.'
  },
  {
    title: 'Coloration végétale',
    text: 'Colorations végétales et techniques douces — balayage, shatush, tie & dye.'
  },
  {
    title: 'Cheveux texturés',
    text: 'Une expertise spécifique sur les cheveux bouclés, frisés et texturés.'
  },
  {
    title: 'Sans précipitation',
    text: 'Des rendez-vous espacés, pour un service pris avec le temps qu’il faut.'
  }
]

const services = [
  { title: 'Coupes', text: 'Femme, homme, enfant, coupe & barbe.', from: '22€', photo: '/coupe-femme.png' },
  { title: 'Coloration', text: 'Racine, balayage, végétale, patine.', from: '35€', photo: '/coloration.png' },
  { title: 'Soins', text: 'Hydratation profonde, rituel bouclé, botox capillaire.', from: '28€', photo: '/soin.png' },
  { title: 'Événementiel', text: 'Chignon, coiffure de soirée et de mariée.', from: '55€', photo: '/chignon-marie.png' }
]

const gallery = [
  { src: '/result-coloration.png', alt: 'Balayage réalisé à l’Atelier Capillaire' },
  { src: '/coupe-homme.png', alt: 'Coupe homme à l’Atelier Capillaire' },
  { src: '/soiree.png', alt: 'Coiffure de soirée à l’Atelier Capillaire' },
  { src: '/hero.png', alt: 'Rituel soin à l’Atelier Capillaire' },
  { src: '/produits-salon.png', alt: 'Produits professionnels utilisés à l’Atelier Capillaire' },
  { src: '/history.png', alt: 'Ambiance de l’Atelier Capillaire' },
  { src: '/equipe.png', alt: 'Préparation d’un rituel soin à l’Atelier Capillaire' },
  { src: '/entree-salon.png', alt: 'Entrée de l’Atelier Capillaire' }
]

const testimonials = [
  {
    quote:
      'Enfin un salon qui comprend mes cheveux bouclés sans vouloir tout lisser. Un vrai savoir-faire.',
    author: 'Inès D.'
  },
  {
    quote:
      'Le diagnostic avant la coupe fait toute la différence, j’ai enfin une coupe qui me va vraiment.',
    author: 'Camille B.'
  },
  {
    quote: 'Coiffure de mariage impeccable, un travail patient et à l’écoute de mes envies.',
    author: 'Aurélie & Marc'
  }
]
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="hero">
      <div class="hero__rail hero__rail--left" aria-hidden="true">
        <span class="hero__scroll">Scroll down</span>
        <span class="hero__rail-line" />
      </div>
      <div class="hero__rail hero__rail--right">
        <div class="hero__social">
          <a
            href="https://instagram.com/ateliercapillaire.toulouse"
            class="hero__social-link"
            target="_blank"
            rel="noopener"
          >Instagram</a>
          <span class="hero__dot" aria-hidden="true" />
          <a
            href="https://facebook.com/ateliercapillairetoulouse"
            class="hero__social-link"
            target="_blank"
            rel="noopener"
          >Facebook</a>
        </div>
      </div>

      <div class="container hero__inner">
        <h1 class="hero__title hero-anim" style="animation-delay: 0.12s">
          Chaque chevelure<br />
          a une <span class="script">histoire</span> à écrire
        </h1>

        <div class="hero__columns hero-anim" style="animation-delay: 0.3s">
          <div class="hero__col-left">
            <div class="hero__portrait">
              <ImagePlaceholder ratio="1 / 1" src="/boucle.png" alt="Portrait — Atelier Capillaire" />
            </div>
            <p class="hero__col-text">
              Fondé en 2021 au cœur de Saint-Cyprien, un atelier pensé pour prendre le temps.
            </p>
          </div>
          <div class="hero__col-right">
            <p class="hero__intro">
              Nous prenons le temps de l'écrire avec vous — diagnostic sur-mesure, coloration
              végétale et coiffure sans précipitation.
            </p>
            <a href="#contact" class="pill-btn">Prendre rendez-vous</a>
          </div>
        </div>

        <div class="hero__wide hero-anim" style="animation-delay: 0.45s">
          <ImagePlaceholder ratio="21 / 9" src="/duo.png" alt="Deux clientes de l'Atelier Capillaire" />
        </div>
      </div>
    </section>

    <div class="container"><div class="divider" /></div>

    <!-- INTRO / HISTOIRE -->
    <section id="histoire" class="section intro">
      <div class="container intro__grid">
        <div class="chapter-label" v-reveal>
          <span class="chapter-label__num">01</span>
          <span class="chapter-label__text">Notre histoire</span>
          <span class="chapter-label__rule" />
        </div>
        <div class="intro__text" v-reveal data-reveal-delay="1">
          <p class="lede intro__lede">
            Fondé en 2021 par Léa Fontaine, l'Atelier Capillaire est né d'une conviction simple :
            chaque chevelure mérite une attention sur-mesure, loin des tendances imposées.
          </p>
          <p class="intro__p">
            Dans un ancien local d'artisan aux briques apparentes, entre miroirs anciens chinés et
            lumière naturelle abondante, chaque prestation répond à une même exigence : la
            technique au service de l'écoute.
          </p>
        </div>
      </div>
    </section>

    <!-- PHILOSOPHIE -->
    <section class="section philosophy">
      <div class="container">
        <div class="chapter-label" v-reveal>
          <span class="chapter-label__num">02</span>
          <span class="chapter-label__text">Notre philosophie</span>
          <span class="chapter-label__rule" />
        </div>
        <ul class="philosophy__grid">
          <li
            v-for="(item, i) in philosophy"
            :key="item.title"
            class="philosophy__item"
            v-reveal
            :data-reveal-delay="(i % 3) + 1"
          >
            <span class="philosophy__index">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="philosophy__title">{{ item.title }}</h3>
            <p class="philosophy__text">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- PRESTATIONS -->
    <section id="prestations" class="section services">
      <div class="container">
        <div class="chapter-label" v-reveal>
          <span class="chapter-label__num">03</span>
          <span class="chapter-label__text">Nos prestations</span>
          <span class="chapter-label__rule" />
        </div>
        <div class="services__grid">
          <div
            v-for="(s, i) in services"
            :key="s.title"
            class="service-card"
            v-reveal
            :data-reveal-delay="(i % 4) + 1"
          >
            <div class="service-card__photo">
              <ImagePlaceholder ratio="4 / 5" :src="s.photo" :alt="s.title" />
            </div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
            <span class="service-card__price">à partir de {{ s.from }}</span>
          </div>
        </div>
        <div class="services__forfait" v-reveal>
          <span class="eyebrow">Forfaits</span>
          <p class="services__forfait-text">
            Forfait Découverte (coupe + soin) — 65€ · Forfait Renaissance (coloration + coupe + soin) — 130€
          </p>
        </div>
      </div>
    </section>

    <!-- GALERIE -->
    <div class="container">
      <ul class="gallery-strip">
        <li v-for="g in gallery" :key="g.src" v-reveal>
          <ImagePlaceholder ratio="3 / 4" :src="g.src" :alt="g.alt" />
        </li>
      </ul>
    </div>

    <!-- TEMOIGNAGES -->
    <section class="section testimonials">
      <div class="container">
        <div class="chapter-label" v-reveal>
          <span class="chapter-label__num">04</span>
          <span class="chapter-label__text">Témoignages</span>
          <span class="chapter-label__rule" />
        </div>
        <ul class="testimonials__grid">
          <li v-for="t in testimonials" :key="t.author">
            <TestimonialCard :quote="t.quote" :author="t.author" />
          </li>
        </ul>
      </div>
    </section>

    <!-- INFOS PRATIQUES / CONTACT -->
    <section id="contact" class="section practical">
      <div class="container practical__grid">
        <div v-reveal>
          <div class="chapter-label">
            <span class="chapter-label__num">05</span>
            <span class="chapter-label__text">Infos pratiques</span>
            <span class="chapter-label__rule" />
          </div>
          <ul class="practical__list">
            <li><strong>Adresse</strong> 22 rue de la République, 31300 Toulouse</li>
            <li><strong>Horaires</strong> Mar–Ven 9h30–19h · Sam 9h–18h</li>
            <li><strong>Accès</strong> Métro ligne A, Saint-Cyprien République</li>
          </ul>
          <div class="practical__actions">
            <a href="tel:+33561000000" class="btn btn-primary">
              Appeler le salon <span class="btn-arrow">→</span>
            </a>
            <a href="mailto:contact@ateliercapillaire.fr" class="pill-btn">Écrire par email</a>
          </div>
        </div>
        <div v-reveal data-reveal-delay="2">
          <ImagePlaceholder ratio="16 / 10" src="/interior.png" alt="Intérieur de l'Atelier Capillaire" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* HERO */
.hero {
  position: relative;
  padding-top: clamp(2.5rem, 6vw, 4.5rem);
  padding-bottom: clamp(1.5rem, 4vw, 3rem);
}

.hero__inner {
  position: relative;
}

.hero__title {
  font-size: clamp(2.6rem, 8vw, 6.4rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
  text-align: center;
  margin: 0 auto clamp(2.5rem, 6vw, 4.5rem);
  max-width: 18ch;
}
.hero__title .script {
  font-size: 1.05em;
}

.hero__columns {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
  margin-bottom: clamp(2rem, 5vw, 3.5rem);
}

.hero__col-left {
  max-width: 260px;
}
.hero__portrait {
  max-width: 220px;
  margin-bottom: 1.2rem;
}
.hero__col-text {
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.6;
}

.hero__col-right {
  padding-top: 0.4rem;
  max-width: 42ch;
}
.hero__intro {
  font-size: 1.1rem;
  color: var(--ink-soft);
  line-height: 1.6;
  margin-bottom: 1.8rem;
}

.hero__wide {
  margin-bottom: clamp(-4.5rem, -7vw, -6.5rem);
  position: relative;
  z-index: 1;
}

/* side rails */
.hero__rail {
  position: absolute;
  top: 48%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  z-index: 2;
}
.hero__rail--left {
  left: clamp(0.5rem, 3vw, 2rem);
}
.hero__rail--right {
  right: clamp(0.5rem, 3vw, 2rem);
}
.hero__scroll {
  writing-mode: vertical-rl;
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--ink-faint);
}
.hero__rail-line {
  width: 1px;
  height: 56px;
  background: var(--line-strong);
}
.hero__social {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}
.hero__social-link {
  writing-mode: vertical-rl;
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-soft);
  transition: color 0.25s ease;
}
.hero__social-link:hover {
  color: var(--ink);
}
.hero__dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--ink-faint);
}

@media (max-width: 1180px) {
  .hero__rail {
    display: none;
  }
}

@media (max-width: 720px) {
  .hero__columns {
    grid-template-columns: 1fr;
  }
  .hero__col-left {
    max-width: none;
  }
  .hero__portrait {
    max-width: 200px;
  }
  .hero__col-right {
    max-width: none;
  }
}

/* INTRO */
.intro__grid {
  display: grid;
  grid-template-columns: 0.6fr 1.4fr;
  gap: 2rem;
}
.intro__lede {
  font-size: 1.5rem;
  margin-bottom: 1.2rem;
  max-width: 46ch;
}
.intro__p {
  color: var(--ink-soft);
  max-width: 52ch;
  margin-bottom: 1.4rem;
  line-height: 1.75;
}

.link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.85rem;
  letter-spacing: 0.03em;
  color: var(--ink);
  border-bottom: 1px solid var(--ink);
  padding-bottom: 2px;
}

/* PHILOSOPHY */
.philosophy__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
}
.philosophy__item {
  background: var(--paper);
  padding: 2.2rem 1.8rem;
}
.philosophy__index {
  font-family: var(--font-script);
  font-style: italic;
  color: var(--ink);
  font-size: 1.3rem;
}
.philosophy__title {
  font-size: 1.15rem;
  margin-block: 0.6rem 0.5rem;
}
.philosophy__text {
  color: var(--ink-soft);
  font-size: 0.92rem;
  line-height: 1.65;
}

/* SERVICES */
.services__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.1rem;
  margin-bottom: 2.2rem;
}
.service-card {
  display: block;
  padding: 1.8rem 1.5rem;
  border: 1px solid var(--line-strong);
  background: var(--paper-dim);
  transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.service-card:hover {
  transform: translateY(-4px);
  border-color: var(--ink);
  background: var(--paper);
}
.service-card__photo {
  margin: -1.8rem -1.5rem 1.2rem;
}
.service-card h3 {
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
}
.service-card p {
  color: var(--ink-soft);
  font-size: 0.88rem;
  line-height: 1.55;
  margin-bottom: 1rem;
}
.service-card__price {
  font-size: 0.78rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--ink-soft);
  font-weight: 600;
}

.services__forfait {
  padding: 1.6rem 1.8rem;
  background: var(--ink);
  color: var(--paper-dim);
}
.services__forfait .eyebrow {
  color: rgba(255, 255, 255, 0.6);
}
.services__forfait-text {
  margin-top: 0.4rem;
  font-size: 0.92rem;
}

/* GALLERY */
.gallery-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.1rem;
  padding-bottom: clamp(3rem, 6vw, 5rem);
}
.gallery-strip li:nth-child(4n + 2),
.gallery-strip li:nth-child(4n + 4) {
  margin-top: clamp(1.5rem, 4vw, 2.5rem);
}

/* TESTIMONIALS */
.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.3rem;
}

/* PRACTICAL */
.practical__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}
.practical__list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-block: 1.6rem 2rem;
}
.practical__list li {
  font-size: 0.95rem;
  color: var(--ink-soft);
}
.practical__list strong {
  display: block;
  color: var(--ink);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 0.25rem;
}
.practical__actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

@media (max-width: 980px) {
  .intro__grid,
  .practical__grid {
    grid-template-columns: 1fr;
  }
  .philosophy__grid,
  .services__grid,
  .testimonials__grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .gallery-strip {
    grid-template-columns: repeat(2, 1fr);
  }
  .gallery-strip li:nth-child(4n + 2),
  .gallery-strip li:nth-child(4n + 4) {
    margin-top: 0;
  }
}

@media (max-width: 560px) {
  .philosophy__grid,
  .services__grid,
  .testimonials__grid,
  .gallery-strip {
    grid-template-columns: 1fr;
  }
}
</style>
