import React, { useState } from 'react';
import { AppData, ExpenseItem } from '../types';
import { THEMES, getSafeTheme } from '../utils/themes';
import { sounds } from '../utils/audio';
import { Search, Trash2, Receipt, ArrowUpDown, Filter } from 'lucide-react';

interface ExpenseLedgerProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

export const ExpenseLedger: React.FC<ExpenseLedgerProps> = ({ data, setData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const theme = getSafeTheme(data.theme);
  const isLight = !!theme.isLight;

  const handleDelete = (id: string) => {
    if (confirm('Delete this expense entry?')) {
      if (data.soundEnabled) sounds.playKeyClick();
      setData(prev => ({
        ...prev,
        expenses: prev.expenses.filter(e => e.id !== id)
      }));
    }
  };

  const filteredExpenses = data.expenses.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryBadgeColors: Record<string, string> = {
    'Food': isLight ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-amber-400/10 text-amber-300 border-amber-400/20',
    'Travel': isLight ? 'bg-blue-100 text-blue-800 border-blue-300' : 'bg-blue-400/10 text-blue-300 border-blue-400/20',
    'College/Books': isLight ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
    'Tech/Sub': isLight ? 'bg-purple-100 text-purple-800 border-purple-300' : 'bg-purple-400/10 text-purple-300 border-purple-400/20',
    'Health': isLight ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-rose-400/10 text-rose-300 border-rose-400/20',
    'Misc': isLight ? 'bg-neutral-200 text-neutral-800 border-neutral-300' : 'bg-neutral-400/10 text-neutral-300 border-neutral-400/20'
  };

  return (
    <div className={`rounded-2xl ${theme.cardBgClass} border ${theme.borderClass} p-5 shadow-lg`}>
      {/* Header & Controls */}
      <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b ${isLight ? 'border-neutral-200' : 'border-white/5'}`}>
        <div className="flex items-center gap-2">
          <Receipt className={`w-4 h-4 ${theme.accentText}`} />
          <h2 className={`text-sm font-mono font-bold ${theme.primaryText} uppercase tracking-wider`}>
            Expense Ledger & Records ({filteredExpenses.length})
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-48">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-2.5 ${isLight ? 'text-neutral-400' : 'text-neutral-500'}`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter transactions..."
              className={`w-full ${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300 placeholder-neutral-400' : 'bg-black/40 text-white border-white/10 placeholder-neutral-500'} border rounded-lg pl-8 pr-3 py-1.5 font-mono text-xs focus:outline-none focus:border-emerald-500`}
            />
          </div>

          {/* Category filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={`${isLight ? 'bg-neutral-100 text-neutral-900 border-neutral-300' : 'bg-black/40 text-neutral-300 border-white/10'} border rounded-lg px-2.5 py-1.5 font-mono text-xs focus:outline-none cursor-pointer`}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="College/Books">College/Books</option>
            <option value="Tech/Sub">Tech/Sub</option>
            <option value="Health">Health</option>
            <option value="Misc">Misc</option>
          </select>
        </div>
      </div>

      {/* Table / List */}
      {filteredExpenses.length === 0 ? (
        <div className={`py-12 text-center ${theme.secondaryText} font-mono text-xs`}>
          No expense records match your filter. Press <kbd className={`${theme.accentText} font-bold`}>/</kbd> to log one.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className={`border-b ${isLight ? 'border-neutral-200 text-neutral-500' : 'border-white/5 text-neutral-500'} uppercase tracking-wider text-[10px]`}>
                <th className="py-2.5 px-3">Date (AD / BS)</th>
                <th className="py-2.5 px-3">Expense Item</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3 text-right">Price (NPR)</th>
                <th className="py-2.5 px-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? 'divide-neutral-200' : 'divide-white/5'}`}>
              {filteredExpenses.map((exp) => (
                <tr key={exp.id} className={`${isLight ? 'hover:bg-neutral-100/70' : 'hover:bg-white/[0.02]'} transition-colors group`}>
                  <td className={`py-3 px-3 whitespace-nowrap ${theme.secondaryText}`}>
                    <div>{exp.dateStr}</div>
                    <div className={`text-[10px] ${isLight ? 'text-amber-700 font-semibold' : 'text-amber-400/80'}`}>{exp.nepaliDateStr}</div>
                  </td>
                  <td className={`py-3 px-3 font-medium ${theme.primaryText}`}>
                    {exp.name}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] border ${categoryBadgeColors[exp.category] || 'bg-neutral-200 text-neutral-800'}`}>
                      {exp.category}
                    </span>
                  </td>
                  <td className={`py-3 px-3 text-right font-bold ${theme.primaryText} whitespace-nowrap`}>
                    Rs. {exp.amount.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <button
                      onClick={() => handleDelete(exp.id)}
                      title="Delete expense"
                      className="p-1.5 rounded hover:bg-rose-500/20 text-neutral-400 hover:text-rose-500 transition-colors opacity-60 group-hover:opacity-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
