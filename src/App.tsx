import { useState } from 'react';
import { Book, Member, Transaction, PageType } from './types';
import { initialBooks, initialMembers, initialTransactions } from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { BookList } from './components/BookList';
import { MemberList } from './components/MemberList';
import { IssueBook } from './components/IssueBook';
import { ReturnBook } from './components/ReturnBook';
import { Transactions } from './components/Transactions';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  // Generate unique ID
  const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

  // Book operations
  const handleAddBook = (bookData: Omit<Book, 'id'>) => {
    const newBook: Book = { ...bookData, id: generateId() };
    setBooks([...books, newBook]);
  };

  const handleEditBook = (id: string, bookData: Omit<Book, 'id'>) => {
    setBooks(books.map((book) => (book.id === id ? { ...bookData, id } : book)));
  };

  const handleDeleteBook = (id: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  // Member operations
  const handleAddMember = (memberData: Omit<Member, 'id'>) => {
    const newMember: Member = { ...memberData, id: generateId() };
    setMembers([...members, newMember]);
  };

  const handleEditMember = (id: string, memberData: Omit<Member, 'id'>) => {
    setMembers(members.map((member) => (member.id === id ? { ...memberData, id } : member)));
  };

  const handleDeleteMember = (id: string) => {
    const member = members.find((m) => m.id === id);
    if (member && member.booksIssued > 0) {
      alert('Cannot delete member with active book issues. Please return all books first.');
      return;
    }
    if (confirm('Are you sure you want to delete this member?')) {
      setMembers(members.filter((m) => m.id !== id));
    }
  };

  // Transaction operations
  const handleIssueBook = (transactionData: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = { ...transactionData, id: generateId() };
    setTransactions([newTransaction, ...transactions]);
  };

  const handleReturnBook = (transactionId: string, returnDate: string, fine: number) => {
    setTransactions(
      transactions.map((t) =>
        t.id === transactionId
          ? { ...t, returnDate, fine, status: 'Returned' as const }
          : t
      )
    );
  };

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard books={books} members={members} transactions={transactions} />;
      case 'books':
        return (
          <BookList
            books={books}
            onAddBook={handleAddBook}
            onEditBook={handleEditBook}
            onDeleteBook={handleDeleteBook}
          />
        );
      case 'members':
        return (
          <MemberList
            members={members}
            onAddMember={handleAddMember}
            onEditMember={handleEditMember}
            onDeleteMember={handleDeleteMember}
          />
        );
      case 'issue':
        return (
          <IssueBook
            books={books}
            members={members}
            onIssueBook={handleIssueBook}
            onUpdateBook={handleEditBook}
            onUpdateMember={handleEditMember}
          />
        );
      case 'return':
        return (
          <ReturnBook
            books={books}
            members={members}
            transactions={transactions}
            onReturnBook={handleReturnBook}
            onUpdateBook={handleEditBook}
            onUpdateMember={handleEditMember}
          />
        );
      case 'transactions':
        return <Transactions transactions={transactions} />;
      default:
        return <Dashboard books={books} members={members} transactions={transactions} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="ml-64 p-8">
        {renderPage()}
      </main>
    </div>
  );
}
