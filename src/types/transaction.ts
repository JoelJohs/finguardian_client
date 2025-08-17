export interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
    categoryId: string;
    userId: string;
    created_at: string;
    category?: Category;
}

export interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
    type: 'income' | 'expense' | 'both';
}

export interface CreateTransactionDTO {
    description: string;
    amount: number;
    type: 'income' | 'expense';
    categoryId: string;
}

export interface UpdateTransactionDTO extends Partial<CreateTransactionDTO> {
    id: string;
}
