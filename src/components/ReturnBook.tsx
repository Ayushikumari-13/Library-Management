import { useState } from 'react';
import { Book, Member, Transaction } from '../types';

interface ReturnBookProps {
  books: Book[];
  members: Member[];
  transactions: Transaction[];
  onReturnBook: (transactionId: string, returnDate: string, fine: number) => void;
  onUpdateBook: (id: string, book: Omit<Book, 'id'>) => void;
  onUpdateMember: (id: string, member: Omit<Member, 'id'>) => void;
}

export function ReturnBook({ books, members, transactions, onReturnBook, onUpdateBook, onUpdateMember }: ReturnBookProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const finePerDay = 5; // ₹5 per day

  const activeTransactions = transactions.filter(
    (t) =>
      (t.status === 'Active' || t.status === 'Overdue') &&
      (t.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.memberName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const calculateFine = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * finePerDay : 0;
  };

  const handleReturn = () => {
    if (!selectedTransaction) return;

    const returnDate = new Date().toISOString().split('T')[0];
    const fine = calculateFine(selectedTransaction.dueDate);

    // Update book
    const book = books.find((b) => b.id === selectedTransaction.bookId);
    if (book) {
      onUpdateBook(book.id, {
        ...book,
        availableCopies: book.availableCopies + 1,
      });
    }

    // Update member
    const member = members.find((m) => m.id === selectedTransaction.memberId);
    if (member) {
      onUpdateMember(member.id, {
        ...member,
        booksIssued: Math.max(0, member.booksIssued - 1),
      });
    }

    onReturnBook(selectedTransaction.id, returnDate, fine);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
    setSelectedTransaction(null);
    setSearchTerm('');
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'Active': return 'bg-yellow-100 text-yellow-700';
      case 'Overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6 animate-slideIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Return Book</h1>
        <p className="text-gray-500">Process book returns and calculate fines</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl flex items-center gap-3 animate-fadeIn">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Book returned successfully!</span>
        </div>
      )}

      {/* Fine Info */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-4">
        <div className="bg-amber-500 text-white p-3 rounded-xl">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-amber-800">Late Return Fine Policy</p>
          <p className="text-amber-600 text-sm">₹{finePerDay} per day for overdue books. Please return on time!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Issues List */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Active Issues</h2>

          <div className="relative mb-4">
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search by book title or member name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="max-h-96 overflow-y-auto space-y-3">
            {activeTransactions.map((transaction) => {
              const fine = calculateFine(transaction.dueDate);
              const isOverdue = fine > 0;

              return (
                <button
                  key={transaction.id}
                  onClick={() => setSelectedTransaction(transaction)}
                  className={`w-full text-left p-4 border rounded-xl transition-all ${
                    selectedTransaction?.id === transaction.id
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-800">{transaction.bookTitle}</p>
                      <p className="text-sm text-gray-500">{transaction.memberName}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(isOverdue ? 'Overdue' : transaction.status)}`}>
                      {isOverdue ? 'Overdue' : transaction.status}
                    </span>
                  </div>
                  <div className="flex justify-between mt-3 text-sm">
                    <span className="text-gray-500">Due: {new Date(transaction.dueDate).toLocaleDateString('en-IN')}</span>
                    {isOverdue && (
                      <span className="text-red-600 font-semibold">Fine: ₹{fine}</span>
                    )}
                  </div>
                </button>
              );
            })}
            {activeTransactions.length === 0 && (
              <p className="text-center text-gray-500 py-8">No active issues found</p>
            )}
          </div>
        </div>

        {/* Return Details */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Return Details</h2>

          {selectedTransaction ? (
            <div className="space-y-4">
              {/* Book Info */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                <p className="text-sm text-indigo-600 mb-1">Book</p>
                <p className="font-bold text-indigo-900">{selectedTransaction.bookTitle}</p>
              </div>

              {/* Member Info */}
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <p className="text-sm text-purple-600 mb-1">Member</p>
                <p className="font-bold text-purple-900">{selectedTransaction.memberName}</p>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Issue Date</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(selectedTransaction.issueDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Due Date</p>
                  <p className="font-semibold text-gray-800">
                    {new Date(selectedTransaction.dueDate).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Return Date */}
              <div className="bg-green-50 rounded-xl p-4">
                <p className="text-sm text-green-600">Return Date</p>
                <p className="font-semibold text-green-800">
                  {new Date().toLocaleDateString('en-IN')} (Today)
                </p>
              </div>

              {/* Fine Calculation */}
              {(() => {
                const fine = calculateFine(selectedTransaction.dueDate);
                const isOverdue = fine > 0;
                const daysLate = Math.ceil((new Date().getTime() - new Date(selectedTransaction.dueDate).getTime()) / (1000 * 60 * 60 * 24));

                return isOverdue ? (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-red-600">Late by {daysLate} day(s)</p>
                        <p className="text-xs text-red-500">₹{finePerDay} × {daysLate} days</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-red-600">Fine Amount</p>
                        <p className="text-2xl font-bold text-red-700">₹{fine}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p className="font-semibold text-green-800">No Fine!</p>
                        <p className="text-sm text-green-600">Book returned on time</p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <button
                onClick={handleReturn}
                className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg"
              >
                Confirm Return
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <p className="text-center">Select an active issue from the list to process return</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
