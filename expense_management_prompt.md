# Construction Project Expense Management System

## Project Overview
Build a modern, scalable web application for managing construction project expenses with user authentication, project management, and expense tracking capabilities.

## Technical Stack Requirements
- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS for minimal, modern UI
- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens with bcrypt for password hashing
- **File Upload**: Multer for image handling with local storage for now. Later we will shift to some cloud platform.
- **State Management**: React Query for server state + Context API for client state
- **Form Handling**: React Hook Form with Zod validation
- **Deployment**: Docker containerization ready

## Core Features & Implementation Requirements

### 1. User Authentication System
```typescript
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  updatedAt: Date;
}
```
- Implement secure signup/login with email validation
- JWT token-based authentication with refresh tokens
- Password strength validation (min 8 chars, mixed case, numbers)
- Protected routes with authentication middleware
- Automatic token refresh handling
- Logout functionality that invalidates tokens

### 2. Project Management
```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
```
- CRUD operations for projects (Create, Read, Update, Delete)
- Image upload with preview and compression
- Project list view with search and filtering
- Responsive card-based layout
- Confirmation dialogs for destructive actions

### 3. Expense Management System
```typescript
interface ExpenseEntry {
  id: string;
  description: string;
  amount: number;
  imageUrls: string[];
  type: 'ESTIMATED' | 'ACTUAL';
  projectId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Estimated Expenses Tab
- Add/edit/delete expense entries
- Multi-image upload per entry
- Real-time total calculation
- Form validation for required fields
- Bulk operations (import/export CSV)

#### Actual Expenses Tab
- Mirror functionality of estimated expenses
- Visual indicators for over/under budget items
- Date tracking for actual expenses
- Receipt image management

### 4. Project Dashboard
```typescript
interface ProjectSummary {
  totalEstimated: number;
  totalActual: number;
  variance: number;
  variancePercentage: number;
  entryCount: {
    estimated: number;
    actual: number;
  };
}
```
- Financial overview cards with key metrics
- Budget variance visualization (charts using Chart.js or Recharts)
- Recent activity timeline
- Export functionality (PDF reports, CSV data)
- Responsive design for mobile devices

## UI/UX Design Requirements

### Design System
- **Color Palette**: Neutral grays with blue accent for primary actions
- **Typography**: Inter or Poppins font family
- **Components**: Consistent button styles, form inputs, and cards
- **Icons**: Lucide React or Heroicons
- **Responsive**: Mobile-first approach with breakpoints

### Key UI Components Needed
1. **Navigation**: Clean header with user menu and project switcher
2. **Forms**: Consistent styling with proper validation states
3. **Tables**: Sortable, filterable expense lists
4. **Modals**: For confirmations, forms, and image previews
5. **Loading States**: Skeleton loaders and spinners
6. **Error Handling**: Toast notifications and error boundaries

## Security & Best Practices

### Security Implementation
- Input sanitization and validation on both client and server
- SQL injection prevention using parameterized queries (Prisma handles this)
- XSS protection with Content Security Policy headers
- Rate limiting for API endpoints
- Secure file upload with type/size restrictions
- Environment variables for sensitive data
- HTTPS enforcement in production

### Code Quality Standards
- TypeScript strict mode enabled
- ESLint + Prettier configuration
- Comprehensive error handling with try-catch blocks
- API response standardization
- Database transactions for multi-step operations
- Unit tests for critical business logic
- Docker containerization for consistent deployments

## File Structure
```
/frontend
  /src
    /components
      /ui (reusable components)
      /forms
      /layouts
    /pages
    /hooks
    /utils
    /contexts
    /types

/backend
  /src
    /controllers
    /middleware
    /models
    /routes
    /utils
    /config
  /prisma
    /schema.prisma
    /migrations
```

## Database Schema Priority
1. Users table with authentication fields
2. Projects table with user relationship
3. ExpenseEntries table with project relationship
4. Proper indexing on foreign keys and frequently queried fields

## Implementation Priority Order
1. Set up project structure and basic authentication
2. Implement user registration/login with protected routes
3. Create project management functionality
4. Build expense entry system (estimated/actual tabs)
5. Develop project dashboard with calculations
6. Add image upload functionality
7. Implement responsive UI and polish
8. Add data export features and final testing

## Performance Considerations
- Implement pagination for large expense lists
- Lazy loading for images
- Debounced search functionality
- Optimistic UI updates for better UX
- Image compression and CDN integration
- Database query optimization with proper indexing

## Deliverables Expected
- Fully functional web application with all specified features
- Clean, maintainable, and well-documented code
- Responsive design that works on all device sizes
- Basic deployment configuration (Docker + environment setup)
- README with setup and deployment instructions

Build this as a production-ready application following modern web development practices. Focus on clean architecture, user experience, and scalable code structure.