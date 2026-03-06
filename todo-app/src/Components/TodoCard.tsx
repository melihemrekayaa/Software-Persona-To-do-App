import { useState } from 'react';
import type { Todo } from '../Interfaces/Todo';
import { CATEGORY_CONFIG } from '../Interfaces/Todo';

interface TodoCardProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (todo: Todo) => void;
}

export default function TodoCard({ todo, onToggle, onDelete, onEdit }: TodoCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const cat = CATEGORY_CONFIG[todo.category];

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '16px 20px',
                marginBottom: '16px',
                border: '1px solid #F1F5F9',
                boxShadow: '0 1px 2px 0 rgba(0,0,0,0.03)',
                transition: 'opacity 0.2s ease',
                opacity: todo.completed ? 0.7 : 1,
            }}
        >
            {/* Checkbox */}
            <button
                onClick={() => onToggle(todo.id)}
                style={{
                    flexShrink: 0,
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: todo.completed ? '2px solid #8BB9FE' : '2px solid #E2E8F0',
                    backgroundColor: todo.completed ? '#8BB9FE' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: 0,
                }}
            >
                {todo.completed && (
                    <svg style={{ width: '14px', height: '14px', color: '#ffffff' }} fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                )}
            </button>

            {/* Title */}
            <span
                style={{
                    flex: 1,
                    fontSize: '15px',
                    color: todo.completed ? '#94A3B8' : '#334155',
                    fontWeight: '500',
                    textDecoration: todo.completed ? 'line-through' : 'none',
                }}
            >
                {todo.title}
            </span>

            {/* Action Buttons (visible on hover) */}
            <div style={{ display: 'flex', alignItems: 'center', opacity: isHovered ? 1 : 0, transition: 'opacity 0.2s', marginRight: '8px' }}>
                <button
                    onClick={() => onEdit(todo)}
                    style={{ padding: '6px', color: '#CBD5E1', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    title="Düzenle"
                >
                    <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                </button>
                <button
                    onClick={() => onDelete(todo.id)}
                    style={{ padding: '6px', color: '#CBD5E1', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    title="Sil"
                >
                    <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Category Tag */}
            <span
                style={{
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    flexShrink: 0,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: cat.color,
                    backgroundColor: cat.bg,
                }}
            >
                {cat.label}
            </span>
        </div>
    );
}
