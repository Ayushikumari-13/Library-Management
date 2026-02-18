export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  publishedYear: number;
  publisher: string;
  location: string;
  addedDate: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  membershipType: 'Student' | 'Faculty' | 'Staff' | 'Premium';
  joinDate: string;
  expiryDate: string;
  booksIssued: number;
  status: 'Active' | 'Inactive' | 'Suspended';
}

export interface Transaction {
  id: string;
  bookId: string;
  bookTitle: string;
  memberId: string;
  memberName: string;
  type: 'Issue' | 'Return';
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  fine?: number;
  status: 'Active' | 'Returned' | 'Overdue';
}

export type PageType = 'dashboard' | 'books' | 'members' | 'issue' | 'return' | 'transactions';
