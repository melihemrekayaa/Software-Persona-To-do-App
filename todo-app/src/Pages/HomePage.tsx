import { useState } from 'react';
import type { Todo } from '../Interfaces/Todo';
import { useTodos } from '../hooks/useTodos';
import TodoForm from '../Components/TodoForm';
import TodoList from '../Components/TodoList';

export default function HomePage() {
    const { todos, addTodo, deleteTodo, updateTodo, toggleTodo, stats } = useTodos();
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

    const handleSubmit = (title: string, category: Todo['category']) => {
        if (editingTodo) {
            updateTodo(editingTodo.id, title, category);
            setEditingTodo(null);
        } else {
            addTodo(title, category);
        }
    };

    const handleEdit = (todo: Todo) => {
        setEditingTodo(todo);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingTodo(null);
    };

    return (
        <div style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: 'system-ui, -apple-system, sans-serif', paddingBottom: '80px' }}>

            {/* Header - Full Width */}
            <header style={{ backgroundColor: '#ffffff', width: '100%', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: '100%', maxWidth: '1000px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px' }}>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {/* Blue Check Icon */}
                        <svg style={{ width: '24px', height: '24px', color: '#3B82F6' }} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h1 style={{ fontSize: '18px', fontWeight: '700', color: '#0F172A', margin: 0 }}>
                            Software Persona
                        </h1>
                    </div>
                </div>
            </header>

            {/* Main Content Area - Strictly Centered and Sized */}
            <main style={{ width: '100%', maxWidth: '780px', padding: '0 24px', display: 'flex', flexDirection: 'column' }}>

                {/* Stats Section */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '48px', width: '100%' }}>

                    <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 28px', border: '1px solid #F1F5F9', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.02)' }}>
                        <p style={{ fontSize: '36px', fontWeight: '800', color: '#1E293B', margin: '0 0 4px 0', lineHeight: 1 }}>
                            {stats.total}
                        </p>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#64748B', margin: 0, fontWeight: '500' }}>
                            <svg style={{ width: '16px', height: '16px', color: '#94A3B8' }} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                            </svg>
                            Toplam Görev
                        </p>
                    </div>

                    <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px 28px', border: '1px solid #F1F5F9', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.02)' }}>
                        <p style={{ fontSize: '36px', fontWeight: '800', color: '#3B82F6', margin: '0 0 4px 0', lineHeight: 1 }}>
                            {stats.completed}
                        </p>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#64748B', margin: 0, fontWeight: '500' }}>
                            <span style={{ width: '16px', height: '16px', backgroundColor: '#3B82F6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg style={{ width: '10px', height: '10px', color: '#ffffff' }} fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            </span>
                            Tamamlanan
                        </p>
                    </div>

                </div>

                {/* Todo Form Section */}
                <TodoForm
                    onSubmit={handleSubmit}
                    editingTodo={editingTodo ? { title: editingTodo.title, category: editingTodo.category } : null}
                    onCancelEdit={handleCancelEdit}
                />

                {/* List Section */}
                <TodoList
                    todos={todos}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={handleEdit}
                />

            </main>
        </div>
    );
}
