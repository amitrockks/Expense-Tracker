import React, { useState, useEffect, useMemo } from 'react';
import './App.css';

const App = () => {
    // --- STATE MANAGEMENT ---

    // 1. Initialize State from LocalStorage
    const [expenses, setExpenses] = useState(() => {
        const savedExpenses = localStorage.getItem('expense-tracker-data');
        if (savedExpenses) {
            return JSON.parse(savedExpenses);
        } else {
            // Default data updated with your new categories
            return [
                { id: 1, title: 'Lunch', amount: 50, category: 'Food & Drinks' },
                { id: 2, title: 'Uber to Work', amount: 15, category: 'Travel' },
            ];
        }
    });

    const [filter, setFilter] = useState('All');

    // Form State
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');

    // Set default category to your first option
    const [category, setCategory] = useState('Food & Drinks');

    // --- EFFECT: Save to LocalStorage ---
    useEffect(() => {
        localStorage.setItem('expense-tracker-data', JSON.stringify(expenses));
    }, [expenses]);

    // --- HANDLERS ---
    const handleAddExpense = (e) => {
        e.preventDefault();
        if (!title || !amount) return;

        const newExpense = {
            id: Date.now(),
            title,
            amount: parseFloat(amount),
            category,
        };

        setExpenses([...expenses, newExpense]);

        // Reset form
        setTitle('');
        setAmount('');
        setCategory('Food & Drinks'); // Reset to default
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this expense?");
        if (confirmDelete) {
            setExpenses(expenses.filter((expense) => expense.id !== id));
        }
    };

    // --- COMPUTED VALUES ---
    const filteredExpenses = expenses.filter((expense) => {
        if (filter === 'All') return true;
        return expense.category === filter;
    });

    const totalAmount = useMemo(() => {
        return filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    }, [filteredExpenses]);

    return (
        <div className="app-container">
            <header className="header">
                <h1>Expense Tracker</h1>
            </header>

            <div className="main-content">
                {/* --- LEFT COLUMN: FORM --- */}
                <div className="card form-card">
                    <h3>Add New Expense</h3>
                    <form onSubmit={handleAddExpense} className="expense-form">
                        <div className="form-group">
                            <label>Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Popcorn"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Amount ($)</label>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                min="0.01"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                {/* UPDATED CATEGORIES HERE */}
                                <option value="Food & Drinks">Food & Drinks</option>
                                <option value="Travel">Travel</option>
                                <option value="Movies">Movies</option>
                                <option value="Medical">Medical</option>
                            </select>
                        </div>

                        <button type="submit" className="btn-primary">Add Expense</button>
                    </form>
                </div>

                {/* --- RIGHT COLUMN: LIST & STATS --- */}
                <div className="card list-card">
                    <div className="controls">
                        <div className="filter-section">
                            <label>Filter by:</label>
                            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                                <option value="All">All Categories</option>
                                {/* UPDATED FILTER CATEGORIES HERE */}
                                <option value="Food & Drinks">Food & Drinks</option>
                                <option value="Travel">Travel</option>
                                <option value="Movies">Movies</option>
                                <option value="Medical">Medical</option>
                            </select>
                        </div>
                        <div className="total-display">
                            <span>Total:</span>
                            <span className="amount">${totalAmount.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="expense-list">
                        {filteredExpenses.length === 0 ? (
                            <p className="empty-state">No expenses found.</p>
                        ) : (
                            filteredExpenses.map((expense) => (
                                <div key={expense.id} className="expense-item">
                                    <div className="expense-info">
                                        <span className="expense-title">{expense.title}</span>
                                        <span className="expense-category-badge">{expense.category}</span>
                                    </div>
                                    <div className="expense-actions">
                                        <span className="expense-amount">-${expense.amount.toFixed(2)}</span>
                                        <button
                                            onClick={() => handleDelete(expense.id)}
                                            className="btn-delete"
                                            title="Delete Expense"
                                        >
                                            &times;
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;