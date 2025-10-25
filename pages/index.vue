<template>
  <div class="max-w-md mx-auto mt-10 p-5 bg-white rounded shadow">
    <h1 class="text-2xl font-bold mb-4">Nuxt 3 To-Do App</h1>
    
    <div class="flex mb-4">
      <input v-model="newTodo" @keyup.enter="addTodoWrapper(newTodo)" 
             class="border p-2 flex-1 rounded mr-2" placeholder="Add a todo" />
      <button @click="addTodoWrapper(newTodo)" class="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
    </div>

    <ul>
      <TodoItem 
        v-for="todo in todos" 
        :key="todo.id" 
        :todo="todo"
        @toggle="toggleTodo"
        @remove="removeTodo"
      />
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodos } from '~/composables/useTodos'
import TodoItem from '~/components/TodoItem.vue'

const { todos, addTodo, toggleTodo, removeTodo } = useTodos()
const newTodo = ref('')

const addTodoWrapper = (text: string) => {
  if (!text.trim()) return
  addTodo(text)
  newTodo.value = ''
}
</script>