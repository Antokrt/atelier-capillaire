<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="divider" />
    <div class="container footer__grid">
      <div class="footer__brand">
        <span class="footer__logo">Atelier Capillaire</span>
        <p class="lede">
          Sublimer chaque texture, révéler chaque caractère.
        </p>
      </div>

      <div class="footer__col">
        <span class="footer__heading">Adresse</span>
        <p>22 rue de la République<br />31300 Toulouse — Saint-Cyprien</p>
      </div>

      <div class="footer__col">
        <span class="footer__heading">Horaires</span>
        <p>
          Mardi – vendredi : 9h30 – 19h00<br />
          Samedi : 9h00 – 18h00<br />
          Fermé dimanche &amp; lundi
        </p>
      </div>

      <div class="footer__col">
        <span class="footer__heading">Contact</span>
        <p>
          05 61 XX XX XX<br />
          contact@ateliercapillaire.fr
        </p>
        <div class="footer__social">
          <span>@ateliercapillaire.toulouse</span>
          <span>Atelier Capillaire Toulouse</span>
        </div>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} Atelier Capillaire — Tous droits réservés</p>
      <p class="footer__disclaimer">Projet vitrine de démonstration — contenu fictif</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--ink);
  color: var(--paper-dim);
}

.footer .divider {
  background: rgba(255, 255, 255, 0.14);
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: 2.5rem;
  padding-top: clamp(2.5rem, 6vw, 3.5rem);
  padding-bottom: clamp(2rem, 5vw, 3rem);
  border-bottom: 1px solid rgba(246, 239, 226, 0.14);
}

.footer__logo {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--paper);
  display: block;
  margin-bottom: 0.6rem;
}

.footer__brand .lede {
  color: rgba(246, 239, 226, 0.65);
  font-size: 1.05rem;
  max-width: 22ch;
}

.footer__heading {
  display: block;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 0.8rem;
}

.footer__col p {
  color: rgba(246, 239, 226, 0.75);
  font-size: 0.9rem;
  line-height: 1.7;
}

.footer__social {
  margin-top: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.82rem;
  color: rgba(246, 239, 226, 0.55);
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-block: clamp(1.2rem, 3vw, 1.6rem);
  font-size: 0.75rem;
  color: rgba(246, 239, 226, 0.45);
}

@media (max-width: 780px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
