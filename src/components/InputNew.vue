<script setup lang="ts">
import { ref } from "vue";

defineProps<{ label: string }>();
const emit = defineEmits<{ "new-item": [title: string] }>();
const text = ref("");

function handleEnter(evt: KeyboardEvent) {
    // Con un IME, Enter confirma la composición, no el item.
    if (evt.isComposing) return;

    const title = text.value.trim();
    if (!title) return;

    emit("new-item", title);
    text.value = "";
}
</script>

<template>
    <input v-model="text" :aria-label="label" @keydown.enter="handleEnter" />
</template>

<style scoped>
input {
    margin-bottom: 20px;
}
</style>
