<template>
  <div class="page">
    <header class="topbar">
      <div>
        <h1 class="title">MINI-GALERIA KOTKÓW</h1>
        <p class="subtitle">Kliknij kotka, żeby go powiększyć!</p>
      </div>

      <button class="btn" @click="refresh" :disabled="loading">
        {{ loading ? "Ładowanie kotków..." : "Odśwież kotki" }}
      </button>
    </header>

    <main>
      <CatLoader v-if="loading" />
      <p v-else-if="error" class="error">{{ error }}</p>

      <CatGallery v-else :cats="cats" @select="openModal" />
    </main>

    <CatModal :cat="selectedCat" :open="!!selectedCat" @close="closeModal" />
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import CatService from "./services/CatService.js";
import CatGallery from "./components/CatGallery.vue";
import CatModal from "./components/CatModal.vue";
import CatLoader from "./components/CatLoader.vue";

const cats = ref([]);
const loading = ref(false);
const error = ref("");
const selectedCat = ref(null);

async function fetchCats() {
  loading.value = true;
  error.value = "";
  try {
    cats.value = await CatService.getCats(6);
  } catch (e) {
    error.value = e?.message || "Nie udało się pobrać kotów...";
    cats.value = [];
  } finally {
    loading.value = false;
  }
}

function refresh() {
  selectedCat.value = null;
  fetchCats();
}

function openModal(cat) {
  selectedCat.value = cat;
}

function closeModal() {
  selectedCat.value = null;
}

onMounted(() => {
  fetchCats();
});
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f6f7fb;
  color: #15162b;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  padding: 18px;
}

.topbar {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  margin: 6px auto 14px;
  max-width: 980px;
}

.title { margin: 0; font-size: 22px; letter-spacing: -0.2px; }
.subtitle { margin: 4px 0 0; font-size: 14px; color: #4a4b63; }

.btn {
  border: 0;
  border-radius: 12px;
  padding: 10px 14px;
  font-weight: 650;
  letter-spacing: -0.1px;
  background: #caccd0ff;
  color: white;
  cursor: pointer;
  transition: transform .08s ease, filter .08s ease;
}

.btn:disabled { opacity: 0.65; cursor: not-allowed; }
.btn:active { transform: scale(0.98); }

main { max-width: 980px; margin: 0 auto; }

.error { color: #1d46deff; font-weight: 600; }
</style>
