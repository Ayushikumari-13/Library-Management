import { Book, Member, Transaction } from '../types';

export const initialBooks: Book[] = [
  {
    id: '1',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0262033848',
    category: 'Computer Science',
    totalCopies: 5,
    availableCopies: 3,
    publishedYear: 2009,
    publisher: 'MIT Press',
    location: 'Shelf A-1',
    addedDate: '2024-01-15'
  },
  {
    id: '2',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    category: 'Programming',
    totalCopies: 4,
    availableCopies: 2,
    publishedYear: 2008,
    publisher: 'Prentice Hall',
    location: 'Shelf A-2',
    addedDate: '2024-01-20'
  },
  {
    id: '3',
    title: 'The Pragmatic Programmer',
    author: 'David Thomas',
    isbn: '978-0135957059',
    category: 'Programming',
    totalCopies: 3,
    availableCopies: 1,
    publishedYear: 2019,
    publisher: 'Addison-Wesley',
    location: 'Shelf A-3',
    addedDate: '2024-02-01'
  },
  {
    id: '4',
    title: 'Design Patterns',
    author: 'Gang of Four',
    isbn: '978-0201633610',
    category: 'Software Engineering',
    totalCopies: 6,
    availableCopies: 4,
    publishedYear: 1994,
    publisher: 'Addison-Wesley',
    location: 'Shelf B-1',
    addedDate: '2024-02-10'
  },
  {
    id: '5',
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz',
    isbn: '978-0073523323',
    category: 'Database',
    totalCopies: 4,
    availableCopies: 3,
    publishedYear: 2010,
    publisher: 'McGraw Hill',
    location: 'Shelf B-2',
    addedDate: '2024-02-15'
  },
  {
    id: '6',
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz',
    isbn: '978-1118063330',
    category: 'Operating Systems',
    totalCopies: 5,
    availableCopies: 5,
    publishedYear: 2012,
    publisher: 'Wiley',
    location: 'Shelf C-1',
    addedDate: '2024-03-01'
  },
  {
    id: '7',
    title: 'Computer Networks',
    author: 'Andrew S. Tanenbaum',
    isbn: '978-0132126953',
    category: 'Networking',
    totalCopies: 3,
    availableCopies: 2,
    publishedYear: 2010,
    publisher: 'Pearson',
    location: 'Shelf C-2',
    addedDate: '2024-03-10'
  },
  {
    id: '8',
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell',
    isbn: '978-0136042594',
    category: 'AI/ML',
    totalCopies: 4,
    availableCopies: 1,
    publishedYear: 2020,
    publisher: 'Pearson',
    location: 'Shelf D-1',
    addedDate: '2024-03-15'
  }
];

export const initialMembers: Member[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@college.edu',
    phone: '9876543210',
    address: '123, College Road, Delhi',
    membershipType: 'Student',
    joinDate: '2024-01-01',
    expiryDate: '2025-01-01',
    booksIssued: 2,
    status: 'Active'
  },
  {
    id: '2',
    name: 'Priya Patel',
    email: 'priya.patel@college.edu',
    phone: '9876543211',
    address: '456, University Lane, Mumbai',
    membershipType: 'Student',
    joinDate: '2024-01-15',
    expiryDate: '2025-01-15',
    booksIssued: 1,
    status: 'Active'
  },
  {
    id: '3',
    name: 'Dr. Amit Kumar',
    email: 'amit.kumar@college.edu',
    phone: '9876543212',
    address: '789, Faculty Housing, Bangalore',
    membershipType: 'Faculty',
    joinDate: '2023-06-01',
    expiryDate: '2025-06-01',
    booksIssued: 3,
    status: 'Active'
  },
  {
    id: '4',
    name: 'Sneha Gupta',
    email: 'sneha.gupta@college.edu',
    phone: '9876543213',
    address: '321, Student Hostel, Chennai',
    membershipType: 'Student',
    joinDate: '2024-02-01',
    expiryDate: '2025-02-01',
    booksIssued: 0,
    status: 'Active'
  },
  {
    id: '5',
    name: 'Rajesh Singh',
    email: 'rajesh.singh@college.edu',
    phone: '9876543214',
    address: '654, Staff Quarters, Pune',
    membershipType: 'Staff',
    joinDate: '2023-09-01',
    expiryDate: '2024-09-01',
    booksIssued: 1,
    status: 'Active'
  },
  {
    id: '6',
    name: 'Anita Desai',
    email: 'anita.desai@college.edu',
    phone: '9876543215',
    address: '987, Premium Block, Hyderabad',
    membershipType: 'Premium',
    joinDate: '2024-03-01',
    expiryDate: '2026-03-01',
    booksIssued: 4,
    status: 'Active'
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: '1',
    bookId: '1',
    bookTitle: 'Introduction to Algorithms',
    memberId: '1',
    memberName: 'Rahul Sharma',
    type: 'Issue',
    issueDate: '2024-03-01',
    dueDate: '2024-03-15',
    status: 'Active'
  },
  {
    id: '2',
    bookId: '2',
    bookTitle: 'Clean Code',
    memberId: '1',
    memberName: 'Rahul Sharma',
    type: 'Issue',
    issueDate: '2024-03-05',
    dueDate: '2024-03-19',
    status: 'Active'
  },
  {
    id: '3',
    bookId: '3',
    bookTitle: 'The Pragmatic Programmer',
    memberId: '2',
    memberName: 'Priya Patel',
    type: 'Issue',
    issueDate: '2024-02-20',
    dueDate: '2024-03-05',
    returnDate: '2024-03-03',
    status: 'Returned'
  },
  {
    id: '4',
    bookId: '8',
    bookTitle: 'Artificial Intelligence: A Modern Approach',
    memberId: '3',
    memberName: 'Dr. Amit Kumar',
    type: 'Issue',
    issueDate: '2024-02-10',
    dueDate: '2024-03-10',
    status: 'Overdue'
  },
  {
    id: '5',
    bookId: '2',
    bookTitle: 'Clean Code',
    memberId: '6',
    memberName: 'Anita Desai',
    type: 'Issue',
    issueDate: '2024-03-08',
    dueDate: '2024-03-22',
    status: 'Active'
  }
];

export const categories = [
  'Computer Science',
  'Programming',
  'Software Engineering',
  'Database',
  'Operating Systems',
  'Networking',
  'AI/ML',
  'Web Development',
  'Mobile Development',
  'Data Science',
  'Cybersecurity',
  'General'
];
