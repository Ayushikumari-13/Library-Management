import { useState } from 'react';
import { Transaction } from '../types';

interface TransactionsProps {
  transactions: Transaction[];
}

export function Transactions({ transactions }: TransactionsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState<'date' | 'member' | 'book'>('date');

  const filteredTransactions = transactions
    .filter((t) => {
      const matchesSearch =
        t.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.memberName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || t.type === filterType;
      const matchesStatus = filterStatus === 'All' || t.status === filterStatus;
      return matchesSearch && matchesType && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
        case 'member':
          return a.memberName.localeCompare(b.memberName);
        case 'book':
          return a.bookTitle.localeCompare(b.bookTitle);
        default:
          return 0;
      }
    });

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'Active': return 'bg-yellow-100 text-yellow-700';
      case 'Returned': return 'bg-green-100 text-green-700';
      case 'Overdue': return 'bg-red-100 text-red-700';
    }
  };

  const getTypeColor = (type: Transaction['type']) => {
    return type === 'Issue' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700';
  };

  // Stats
  const totalIssues = transactions.filter((t) => t.type === 'Issue').length;
  const totalReturns = transactions.filter((t) => t.status === 'Returned').length;
  const activeIssues = transactions.filter((t) => t.status === 'Active').length;
  const overdueIssues = transactions.filter((t) => t.status === 'Overdue').length;
  const totalFines = transactions.reduce((sum, t) => sum + (t.fine || 0), 0);

  return (
    <div className="space-y-6 animate-slideIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Transaction History</h1>
        <p className="text-gray-500">View all book issue and return transactions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Issues</p>
              <p className="text-xl font-bold text-gray-800">{totalIssues}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Returned</p>
              <p className="text-xl font-bold text-gray-800">{totalReturns}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Active</p>
              <p className="text-xl font-bold text-gray-800">{activeIssues}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Overdue</p>
              <p className="text-xl font-bold text-gray-800">{overdueIssues}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Fines</p>
              <p className="text-xl font-bold text-gray-800">₹{totalFines}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by book or member..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          >
            <option value="All">All Types</option>
            <option value="Issue">Issue</option>
            <option value="Return">Return</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Returned">Returned</option>
            <option value="Overdue">Overdue</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'member' | 'book')}
            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          >
            <option value="date">Sort by Date</option>
            <option value="member">Sort by Member</option>
            <option value="book">Sort by Book</option>
          </select>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </p>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">ID</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Book</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Member</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Type</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Issue Date</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Due Date</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Return Date</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Fine</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6 text-sm text-gray-600">#{transaction.id}</td>
                  <td className="py-4 px-6">
                    <p className="font-medium text-gray-800 truncate max-w-[200px]">{transaction.bookTitle}</p>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{transaction.memberName}</td>
                  <td className="py-4 px-6">
                    <span className={`text-xs px-3 py-1 rounded-full ${getTypeColor(transaction.type)}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {new Date(transaction.issueDate).toLocaleDateString('en-IN')}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {new Date(transaction.dueDate).toLocaleDateString('en-IN')}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {transaction.returnDate
                      ? new Date(transaction.returnDate).toLocaleDateString('en-IN')
                      : '-'}
                  </td>
                  <td className="py-4 px-6">
                    {transaction.fine ? (
                      <span className="text-red-600 font-semibold">₹{transaction.fine}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredTransactions.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          <p className="text-gray-500 mt-4">No transactions found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}
