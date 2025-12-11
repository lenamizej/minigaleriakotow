<template>
  <section class="grid" aria-label="Mini-galeria kotów">
    <button
      v-for="cat in cats"
      :key="cat.id"
      class="card"
      @click="$emit('select', cat)"
      aria-label="Powiększ zdjęcie kotka"
    >
      <img class="img" :src="cat.url" alt="Kot" loading="lazy" />
    </button>
  </section>
</template>

<script setup>
defineProps({
  cats: { type: Array, required: true },
});
</script>

<style scoped>
.grid {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 10px;
}

@media (max-width: 720px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 420px) {
  .grid { grid-template-columns: 1fr; }
}

.card {
  border: 0;
  padding: 0;
  border-radius: 14px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 10px 24px rgba(20, 24, 54, 0.08);
  cursor: pointer;
  transform: translateZ(0);
  transition: transform .12s ease, filter .12s ease;
}

.card:hover { transform: translateY(-2px); filter: brightness(1.02); }

.img { width: 100%; height: 190px; object-fit: cover; display: block; }
</style>
