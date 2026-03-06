import { useState, useEffect, useCallback } from 'react';
import type { Todo, CategoryType } from '../Interfaces/Todo';

const STORAGE_KEY = 'todo-app-data';

function loadTodos(): Todo[] {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

function saveTodos(todos: Todo[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function useTodos() {
    const [todos, setTodos] = useState<Todo[]>(loadTodos);

    useEffect(() => {
        saveTodos(todos);
    }, [todos]);

    const addTodo = useCallback((title: string, category: CategoryType) => {
        const newTodo: Todo = {
            id: crypto.randomUUID(),
            title: title.trim(),
            category,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTodos((prev) => [newTodo, ...prev]);
    }, []);

    const deleteTodo = useCallback((id: string) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    }, []);

    const updateTodo = useCallback((id: string, title: string, category: CategoryType) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id
                    ? { ...todo, title: title.trim(), category }
                    : todo
            )
        );
    }, []);

    const toggleTodo = useCallback((id: string) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }, []);

    const stats = {
        total: todos.length,
        active: todos.filter((t) => !t.completed).length,
        completed: todos.filter((t) => t.completed).length,
    };

    return { todos, addTodo, deleteTodo, updateTodo, toggleTodo, stats };
}
