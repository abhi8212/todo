import { ref } from 'vue'

export interface Todo {
  id: number
  text: string
  completed: boolean
}

export const useTodos = () => {
  const todos = ref<Todo[]>([])

  const addTodo = (text: string) => {
    todos.value.push({ id: Date.now(), text, completed: false })
  }

  const toggleTodo = (id: number) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.completed = !todo.completed
  }

  const removeTodo = (id: number) => {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  return { todos, addTodo, toggleTodo, removeTodo }
}