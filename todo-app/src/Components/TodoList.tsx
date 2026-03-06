import type { Todo } from '../Interfaces/Todo';
import TodoCard from './TodoCard';

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (todo: Todo) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
    if (todos.length === 0) {
        return (
            <div style={{
                marginTop: '32px',
                border: '1.5px dashed #E2E8F0',
                borderRadius: '24px',
                padding: '56px 24px',
                textAlign: 'center',
                backgroundColor: 'transparent'
            }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        backgroundColor: '#F8FAFC',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <svg style={{ width: '24px', height: '24px', color: '#94A3B8' }} fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                    </div>
                </div>
                <h3 style={{ color: '#1E293B', fontWeight: '700', fontSize: '16px', margin: '0 0 8px 0' }}>
                    Bekleyen görev yok
                </h3>
                <p style={{ color: '#94A3B8', fontSize: '13px', lineHeight: '1.6', maxWidth: '300px', margin: '0 auto', fontWeight: '500' }}>
                    Şu an için her şey tamamlandı. Devam etmek için<br />
                    yukarıdan yeni bir görev ekleyin!
                </p>
            </div>
        );
    }

    return (
        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {todos.map((todo) => (
                <TodoCard
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}
