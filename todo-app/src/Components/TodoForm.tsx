import { useState, useRef, useEffect } from 'react';
import type { CategoryType } from '../Interfaces/Todo';
import { CATEGORY_CONFIG } from '../Interfaces/Todo';

interface TodoFormProps {
    onSubmit: (title: string, category: CategoryType) => void;
    editingTodo?: { title: string; category: CategoryType } | null;
    onCancelEdit?: () => void;
}

export default function TodoForm({ onSubmit, editingTodo, onCancelEdit }: TodoFormProps) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState<CategoryType>('study');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingTodo) {
            setTitle(editingTodo.title);
            setCategory(editingTodo.category);
            inputRef.current?.focus();
        }
    }, [editingTodo]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onSubmit(title, category);
        setTitle('');
        setCategory('study');
        inputRef.current?.focus();
    };

    const handleCancel = () => {
        setTitle('');
        setCategory('study');
        onCancelEdit?.();
    };

    const isEditing = !!editingTodo;

    return (
        <div style={{ paddingBottom: '48px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

            <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1E293B', textAlign: 'center', marginBottom: '24px', margin: '0 0 24px 0' }}>
                {isEditing ? 'Görevi Düzenle' : 'Yeni bir görev ekle'}
            </h2>

            <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '600px' }}>

                {/* Input Bar */}
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#EEF2FF', borderRadius: '9999px', padding: '6px', border: '1px solid #E0E7FF' }}>

                    <div style={{ paddingLeft: '16px', paddingRight: '12px', color: '#3B82F6' }}>
                        <svg style={{ width: '20px', height: '20px', opacity: 0.8 }} fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </div>

                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Ne yapılması gerekiyor?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={{ flex: 1, backgroundColor: 'transparent', border: 'none', color: '#334155', fontSize: '15px', outline: 'none', padding: '8px 0' }}
                    />

                    <button
                        type="submit"
                        style={{ padding: '8px 24px', backgroundColor: '#3B82F6', color: '#ffffff', fontWeight: '600', borderRadius: '9999px', fontSize: '14px', border: 'none', cursor: 'pointer', marginLeft: '8px' }}
                    >
                        {isEditing ? 'Güncelle' : 'Ekle'}
                    </button>
                </div>

                {/* Categories Section */}
                <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
                        const isSelected = category === key;
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setCategory(key as CategoryType)}
                                style={{
                                    fontSize: '11px', textTransform: 'uppercase', fontWeight: '700', padding: '6px 16px', borderRadius: '9999px', cursor: 'pointer', letterSpacing: '0.05em',
                                    color: cfg.color,
                                    backgroundColor: cfg.bg,
                                    border: isSelected ? `2px solid ${cfg.color}` : `1px solid ${cfg.color}40`,
                                    opacity: isSelected ? 1 : 0.6,
                                }}
                            >
                                {cfg.label}
                            </button>
                        )
                    })}

                    {isEditing && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            style={{ fontSize: '11px', textTransform: 'uppercase', fontWeight: '700', padding: '6px 16px', borderRadius: '9999px', backgroundColor: '#F1F5F9', color: '#64748B', border: 'none', cursor: 'pointer', marginLeft: '8px' }}
                        >
                            İptal
                        </button>
                    )}
                </div>

            </form>
        </div>
    );
}
