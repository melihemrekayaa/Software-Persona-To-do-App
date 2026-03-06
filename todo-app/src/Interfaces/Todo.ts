export interface Todo {
    id: string;
    title: string;
    category: CategoryType;
    completed: boolean;
    createdAt: string;
}

export type CategoryType = 'study' | 'personal' | 'exam';

export type FilterType = 'all' | 'active' | 'completed';

export const CATEGORY_CONFIG: Record<CategoryType, { label: string; color: string; bg: string }> = {
    study: { label: 'DERS', color: '#6366F1', bg: '#EEF2FF' },
    personal: { label: 'KİŞİSEL', color: '#10B981', bg: '#ECFDF5' },
    exam: { label: 'SINAV', color: '#F59E0B', bg: '#FFFBEB' },
};
