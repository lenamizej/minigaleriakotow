<template>
  <teleport to="body">
    <div v-if="open" class="overlay" role="dialog" aria-modal="true" @click="onOverlay">
      <div class="modal" @click.stop>
        <button class="close" @click="emit('close')" aria-label="Zamknij">✕</button>
        <img class="big" :src="cat?.url" alt="Powiększone zdjęcie kota" />
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted } from "vue";

const props = defineProps({
  open: { type: Boolean, default: false },
  cat: { type: Object, default: null },
});

const emit = defineEmits(["close"]);

function onOverlay() {
  emit("close");
}

function onKey(e) {
  if (e.key === "Escape" && props.open) emit("close");
}

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(12, 14, 30, 0.72);
  display: grid;
  place-items: center;
  padding: 14px;
  z-index: 1000;
}

.modal {
  width: min(920px, 100%);
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  overflow: hidden;
  position: relative;
}

.close {
  position: absolute;
  top: 10px;
  right: 10px;
  border: 0;
  background: rgba(255,255,255,0.9);
  border-radius: 10px;
  width: 34px;
  height: 34px;
  cursor: pointer;
  font-size: 18px;
  line-height: 34px;
}

.big {
  width: 100%;
  height: min(76vh, 640px);
  object-fit: contain;
  display: block;
}
</style>
