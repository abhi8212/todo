<template>
  <li class="flex justify-between items-center p-2 border-b">
    <span :class="{ 'line-through text-gray-400': todo.completed }">{{ todo.text }}</span>
    <div>
      <button @click="$emit('toggle', todo.id)" class="mr-2 text-green-500">✔</button>
      <button @click="$emit('remove', todo.id)" class="text-red-500">✖</button>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { Todo } from '~/composables/useTodos'

defineProps<{ todo: Todo }>() 
</script>