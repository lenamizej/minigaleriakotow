<template>
  <div class="grid" aria-label="Ładowanie kotów">
    <div v-for="n in 6" :key="n" class="skeleton"></div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 10px;
}

@media (max-width: 720px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 420px) { .grid { grid-template-columns: 1fr; } }

.skeleton {
  height: 190px;
  border-radius: 14px;
  background: linear-gradient(90deg, #eef0ff 0%, #f7f8ff 45%, #eef0ff 90%);
  background-size: 220% 100%;
  animation: shimmer 1.1s infinite;
  box-shadow: 0 10px 24px rgba(20, 24, 54, 0.08);
}

@keyframes shimmer {
  0% { background-position: 0% 0; }
  100% { background-position: 100% 0; }
}
</style>
