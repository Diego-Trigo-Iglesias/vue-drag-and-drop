<script setup lang="ts">
import { reactive, ref } from "vue";
import InputNew from "./InputNew.vue";

interface Item {
    id: string;
    title: string;
}

interface Board {
    id: string;
    name: string;
    items: Item[];
}

const newBoardName = ref("");
const boards = reactive<Board[]>([
    {
        id: crypto.randomUUID(),
        name: "board-1",
        items: [{ id: crypto.randomUUID(), title: "Hola a todos" }],
    },
    {
        id: crypto.randomUUID(),
        name: "board-2",
        items: [{ id: crypto.randomUUID(), title: "Hola a todos 2" }],
    },
]);

function moveItem(itemId: string, from: Board | undefined, to: Board) {
    if (!from || from === to) return;

    const index = from.items.findIndex((item) => item.id === itemId);
    if (index === -1) return;

    to.items.push(...from.items.splice(index, 1));
}

function startDrag(evt: DragEvent, boardId: string, itemId: string) {
    if (!evt.dataTransfer) return;
    evt.dataTransfer.effectAllowed = "move";
    evt.dataTransfer.setData("item", JSON.stringify({ boardId, itemId }));
}

function onDrop(evt: DragEvent, dest: Board) {
    // Vacío si lo que se suelta no es un item (un archivo, texto, un enlace...).
    const data = evt.dataTransfer?.getData("item");
    if (!data) return;

    const { boardId, itemId } = JSON.parse(data);
    moveItem(itemId, boards.find((board) => board.id === boardId), dest);
}

function handleNewItem(title: string, board: Board) {
    board.items.push({ id: crypto.randomUUID(), title });
}

function createNewBoard() {
    const name = newBoardName.value.trim();
    if (!name) return;

    boards.push({ id: crypto.randomUUID(), name, items: [] });
    newBoardName.value = "";
}
</script>

<template>
    <div>
        <form class="create-list" @submit.prevent="createNewBoard">
            <input v-model="newBoardName" aria-label="Name of board" placeholder="Name of board" />
            <button type="submit">Create list</button>
        </form>

        <div class="boards-container">
            <div class="boards">
                <div class="board" @drop.prevent="onDrop($event, board)" @dragover.prevent @dragenter.prevent
                    v-for="(board, index) in boards" :key="board.id">
                    {{ board.name }}
                    <div class="input">
                        <InputNew :label="`New item in ${board.name}`"
                            @new-item="(title) => handleNewItem(title, board)" />
                    </div>
                    <div class="item drag-el" draggable="true" @dragstart="startDrag($event, board.id, item.id)"
                        v-for="item in board.items" :key="item.id">
                        <span class="title">{{ item.title }}</span>
                        <!-- Alternativa al arrastre para teclado y pantallas táctiles. -->
                        <button v-if="index > 0" type="button"
                            :aria-label="`Move ${item.title} to ${boards[index - 1].name}`"
                            @click="moveItem(item.id, board, boards[index - 1])">←</button>
                        <button v-if="index < boards.length - 1" type="button"
                            :aria-label="`Move ${item.title} to ${boards[index + 1].name}`"
                            @click="moveItem(item.id, board, boards[index + 1])">→</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.create-list {
    display: flex;
    gap: 5px;
    margin-bottom: 5px;
}

.boards-container {
    margin-top: 10px;
}

.drag-el {
    display: flex;
    gap: 5px;
    align-items: center;
    background-color: #fff;
    margin-bottom: 10px;
    padding: 5px;
}

.title {
    flex: 1;
}

.boards {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.board {
    background: #ccc;
    padding: 10px;
}
</style>
