import { useState } from 'react';
import { Book, Member, Transaction } from '../types';

interface IssueBookProps {
  books: Book[];
  members: Member[];
  onIssueBook: (transaction: Omit<Transaction, 'id'>) => void;
  onUpdateBook: (id: string, book: Omit<Book, 'id'>) => void;
  onUpdateMember: (id: string, member: Omit<Member, 'id'>) => void;
}

export function IssueBook({ books, members, onIssueBook, onUpdateBook, onUpdateMember }: IssueBookProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [bookSearch, setBookSearch] = useState('');
  const [memberSearch, setMemberSearch] = useState('');
  const [dueDate, setDueDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date.toISOString().split('T')[0];
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const availableBooks = books.filter(
    (book) =>
      book.availableCopies > 0 &&
      (book.title.toLowerCase().includes(bookSearch.toLowerCase()) ||
        book.author.toLowerCase().includes(bookSearch.toLowerCase()) ||
        book.isbn.includes(bookSearch))
  );

  const activeMembers = members.filter(
    (member) =>
      member.status === 'Active' &&
      (member.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
        member.email.toLowerCase().includes(memberSearch.toLowerCase()) ||
        member.phone.includes(memberSearch))
  );

  const getMaxBooks = (type: Member['membershipType']) => {
    switch (type) {
      case 'Student': return 3;
      case 'Faculty': return 10;
      case 'Staff': return 5;
      case 'Premium': return 15;
    }
  };

  const handleIssue = () => {
    if (!selectedBook || !selectedMember) return;

    const maxBooks = getMaxBooks(selectedMember.membershipType);
    if (selectedMember.booksIssued >= maxBooks) {
      alert(`This member has reached the maximum limit of ${maxBooks} books.`);
      return;
    }

    const transaction: Omit<Transaction, 'id'> = {
      bookId: selectedBook.id,
      bookTitle: selectedBook.title,
      memberId: selectedMember.id,
      memberName: selectedMember.name,
      type: 'Issue',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate,
      status: 'Active',
    };

    // Update book available copies
    onUpdateBook(selectedBook.id, {
      ...selectedBook,
      availableCopies: selectedBook.availableCopies - 1,
    });

    // Update member books issued
    onUpdateMember(selectedMember.id, {
      ...selectedMember,
      booksIssued: selectedMember.booksIssued + 1,
    });

    onIssueBook(transaction);

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    setSelectedBook(null);
    setSelectedMember(null);
    setBookSearch('');
    setMemberSearch('');
  };

  return (
    <div className="space-y-6 animate-slideIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Issue Book</h1>
        <p className="text-gray-500">Issue a book to a library member</p>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl flex items-center gap-3 animate-fadeIn">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Book issued successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Select Book */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Step 1: Select Book
          </h2>
          
          <div className="relative mb-4">
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search books by title, author or ISBN..."
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {selectedBook ? (
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-indigo-900">{selectedBook.title}</p>
                  <p className="text-sm text-indigo-700">{selectedBook.author}</p>
                  <p className="text-xs text-indigo-600 mt-1">ISBN: {selectedBook.isbn}</p>
                  <p className="text-sm text-indigo-700 mt-2">
                    Available: {selectedBook.availableCopies} / {selectedBook.totalCopies}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedBook(null)}
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-2">
              {availableBooks.map((book) => (
                <button
                  key={book.id}
                  onClick={() => setSelectedBook(book)}
                  className="w-full text-left p-3 border border-gray-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 transition-all"
                >
                  <p className="font-medium text-gray-800">{book.title}</p>
                  <p className="text-sm text-gray-500">{book.author}</p>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-400">{book.category}</span>
                    <span className="text-xs text-green-600">Available: {book.availableCopies}</span>
                  </div>
                </button>
              ))}
              {availableBooks.length === 0 && (
                <p className="text-center text-gray-500 py-4">No available books found</p>
              )}
            </div>
          )}
        </div>

        {/* Select Member */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Step 2: Select Member
          </h2>

          <div className="relative mb-4">
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search members by name, email or phone..."
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
          </div>

          {selectedMember ? (
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-purple-900">{selectedMember.name}</p>
                  <p className="text-sm text-purple-700">{selectedMember.email}</p>
                  <p className="text-sm text-purple-700">{selectedMember.phone}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded-full">
                      {selectedMember.membershipType}
                    </span>
                    <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">
                      Books: {selectedMember.booksIssued} / {getMaxBooks(selectedMember.membershipType)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="text-purple-600 hover:text-purple-800"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-2">
              {activeMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className="w-full text-left p-3 border border-gray-200 rounded-xl hover:bg-purple-50 hover:border-purple-300 transition-all"
                >
                  <p className="font-medium text-gray-800">{member.name}</p>
                  <p className="text-sm text-gray-500">{member.email}</p>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-400">{member.membershipType}</span>
                    <span className="text-xs text-blue-600">
                      Books: {member.booksIssued} / {getMaxBooks(member.membershipType)}
                    </span>
                  </div>
                </button>
              ))}
              {activeMembers.length === 0 && (
                <p className="text-center text-gray-500 py-4">No active members found</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Issue Details */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Step 3: Confirm Issue
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
            <input
              type="date"
              value={new Date().toISOString().split('T')[0]}
              disabled
              className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleIssue}
              disabled={!selectedBook || !selectedMember}
              className={`w-full py-3 rounded-xl font-medium transition-all shadow-lg ${
                selectedBook && selectedMember
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              Issue Book
            </button>
          </div>
        </div>

        {/* Summary */}
        {selectedBook && selectedMember && (
          <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
            <h3 className="font-semibold text-green-800 mb-2">Issue Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Book</p>
                <p className="font-medium text-gray-800">{selectedBook.title}</p>
              </div>
              <div>
                <p className="text-gray-500">Member</p>
                <p className="font-medium text-gray-800">{selectedMember.name}</p>
              </div>
              <div>
                <p className="text-gray-500">Issue Date</p>
                <p className="font-medium text-gray-800">{new Date().toLocaleDateString('en-IN')}</p>
              </div>
              <div>
                <p className="text-gray-500">Due Date</p>
                <p className="font-medium text-gray-800">{new Date(dueDate).toLocaleDateString('en-IN')}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
