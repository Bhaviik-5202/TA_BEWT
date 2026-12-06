export type MockRecord = Record<string, string | number | boolean>;

export interface ResourceCatalogEntry {
  key: string;
  label: string;
  description: string;
  records: MockRecord[];
}

export const MOCK_RESOURCES: ResourceCatalogEntry[] = [
  {
    key: "users",
    label: "1. Users API",
    description: "Application user accounts",
    records: [
      { id: "1", name: "Aarav Patel", email: "aarav@example.com", role: "Admin" },
      { id: "2", name: "Diya Shah", email: "diya@example.com", role: "User" },
    ],
  },
  {
    key: "students",
    label: "2. Students API",
    description: "Enrolled B.Tech students",
    records: [
      { id: "1", name: "Bhavik Joshi", rollNo: "240101001", semester: 4, branch: "CSE" },
      { id: "2", name: "Neha Trivedi", rollNo: "240101002", semester: 4, branch: "IT" },
    ],
  },
  {
    key: "faculties",
    label: "3. Faculties API",
    description: "Department faculty directory",
    records: [
      { id: "1", name: "Dr. Ramesh Patel", department: "CSE", experienceYears: 12 },
      { id: "2", name: "Prof. Sneha Dave", department: "IT", experienceYears: 7 },
    ],
  },
  {
    key: "courses",
    label: "4. Courses API",
    description: "Semester subjects and credits",
    records: [
      { id: "1", code: "2501CS402", title: "Backend Web Technology", credits: 4 },
      { id: "2", code: "2501CS401", title: "Operating Systems", credits: 4 },
    ],
  },
  {
    key: "books",
    label: "5. Books API",
    description: "Library book catalog",
    records: [
      { id: "1", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", copies: 5 },
      { id: "2", title: "Clean Code", author: "Robert C. Martin", copies: 8 },
    ],
  },
  {
    key: "products",
    label: "6. Products API",
    description: "E-commerce product inventory",
    records: [
      { id: "1", name: "Mechanical Keyboard", price: 2499, category: "Accessories" },
      { id: "2", name: "27-inch 4K Monitor", price: 24999, category: "Displays" },
    ],
  },
  {
    key: "orders",
    label: "7. Orders API",
    description: "Customer purchase orders",
    records: [
      { id: "1", orderCode: "ORD-1001", customer: "Karan Mehta", total: 2499, status: "Delivered" },
      { id: "2", orderCode: "ORD-1002", customer: "Priya Nair", total: 24999, status: "Shipped" },
    ],
  },
  {
    key: "tasks",
    label: "8. Tasks API",
    description: "Project & sprint tasks",
    records: [
      { id: "1", title: "Build Next.js Route Handlers", priority: "High", completed: true },
      { id: "2", title: "Integrate Prisma ORM", priority: "Medium", completed: false },
    ],
  },
  {
    key: "events",
    label: "9. Events API",
    description: "Campus technical events",
    records: [
      { id: "1", title: "Backend Hackathon 2026", venue: "Auditorium A", seats: 120 },
      { id: "2", title: "Next.js Workshop", venue: "Lab 3", seats: 60 },
    ],
  },
  {
    key: "departments",
    label: "10. Departments API",
    description: "University engineering departments",
    records: [
      { id: "1", code: "CSE", name: "Computer Science & Engineering", hod: "Dr. R. Patel" },
      { id: "2", code: "IT", name: "Information Technology", hod: "Dr. M. Shah" },
    ],
  },
];

export function findResourceEntry(resource: string): ResourceCatalogEntry | undefined {
  return MOCK_RESOURCES.find((entry) => entry.key === resource.toLowerCase());
}
