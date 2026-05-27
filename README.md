# 📚 Book Management System

A modern, responsive Book Management System built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. This application allows users to perform full CRUD operations on a book collection with search and filter capabilities.

## 🌟 Features

- ✅ **View Books**: Display all books in a beautiful card-based grid layout
- ✅ **Add Books**: Create new book entries with title, author, genre, publication year, and description
- ✅ **Edit Books**: Update existing book information
- ✅ **Delete Books**: Remove books from the collection with confirmation
- ✅ **Search**: Filter books by title or author in real-time
- ✅ **Filter by Genre**: Filter books by genre category
- ✅ **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- ✅ **Loading States**: Visual feedback during API operations
- ✅ **Error Handling**: Graceful error messages and retry options
- ✅ **Form Validation**: Client-side validation for all input fields
- ✅ **Modern UI**: Clean, professional interface with smooth animations

## 🚀 Live Demo

**Live URL**: [Your Deployed URL Here]

**GitHub Repository**: [Your GitHub URL Here]

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **API**: MockAPI (or your chosen mock API service)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.x or higher
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd book-management-system
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Mock API

This project uses MockAPI for the backend. You have two options:

#### Option A: Use the Provided MockAPI (Quick Start)
The project comes with a pre-configured MockAPI endpoint. You can use it as-is for testing.

#### Option B: Create Your Own MockAPI (Recommended)

1. Go to [MockAPI.io](https://mockapi.io/)
2. Create a free account
3. Create a new project
4. Create a resource named `books` with the following schema:

```json
{
  "id": "string",
  "title": "string",
  "author": "string",
  "genre": "string",
  "publicationYear": "number",
  "description": "string",
  "createdAt": "date"
}
```

5. Copy your API endpoint URL

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=https://your-mockapi-url.mockapi.io/api
```

Replace `https://your-mockapi-url.mockapi.io/api` with your actual MockAPI endpoint.

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
book-management-system/
├── app/
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Main page with book list
│   └── globals.css         # Global styles
├── components/
│   ├── BookCard.tsx        # Individual book card component
│   ├── BookForm.tsx        # Add/Edit book form modal
│   └── SearchBar.tsx       # Search and filter component
├── lib/
│   └── api.ts              # API client and functions
├── public/                 # Static assets
├── .env.local              # Environment variables
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🎯 Usage

### Adding a Book
1. Click the "Add Book" button in the header
2. Fill in the book details (title, author, genre, publication year, description)
3. Click "Add Book" to save

### Editing a Book
1. Click the "Edit" button on any book card
2. Modify the book details in the form
3. Click "Update Book" to save changes

### Deleting a Book
1. Click the "Delete" button on any book card
2. Confirm the deletion in the popup dialog

### Searching Books
- Type in the search bar to filter books by title or author
- Results update in real-time as you type

### Filtering by Genre
- Select a genre from the dropdown to filter books
- Select "All Genres" to clear the filter

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com/)

3. Click "New Project" and import your GitHub repository

4. Configure environment variables:
   - Add `NEXT_PUBLIC_API_URL` with your MockAPI endpoint

5. Click "Deploy"

Your application will be live in minutes!

### Deploy to Netlify

1. Push your code to GitHub

2. Go to [Netlify](https://www.netlify.com/)

3. Click "Add new site" → "Import an existing project"

4. Connect your GitHub repository

5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

6. Add environment variables in Site settings

7. Deploy

## 📝 API Endpoints

The application uses the following API endpoints:

- `GET /books` - Fetch all books
- `GET /books/:id` - Fetch a single book
- `POST /books` - Create a new book
- `PUT /books/:id` - Update a book
- `DELETE /books/:id` - Delete a book

## 🎨 Features Breakdown

### Component Architecture
- **Modular Components**: Reusable, well-structured components
- **Type Safety**: Full TypeScript support for better development experience
- **Props Validation**: Proper prop types for all components

### State Management
- **React Hooks**: useState, useEffect for local state management
- **Optimistic Updates**: Immediate UI feedback for better UX

### Error Handling
- **API Error Handling**: Graceful error messages
- **Form Validation**: Client-side validation with error messages
- **Loading States**: Visual feedback during async operations

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Breakpoints**: Responsive grid layout for different screen sizes
- **Touch-Friendly**: Large touch targets for mobile users

## 🧪 Testing the Application

### Manual Testing Checklist

- [ ] Add a new book with all fields
- [ ] Add a book with only required fields
- [ ] Edit an existing book
- [ ] Delete a book
- [ ] Search for books by title
- [ ] Search for books by author
- [ ] Filter books by genre
- [ ] Test on mobile device
- [ ] Test on tablet
- [ ] Test on desktop

## 🐛 Troubleshooting

### API Connection Issues

If you're having trouble connecting to the API:

1. Check your `.env.local` file has the correct API URL
2. Ensure the API URL starts with `https://`
3. Verify your MockAPI project is active
4. Check browser console for error messages

### Build Errors

If you encounter build errors:

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## 📦 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created as part of a React assignment evaluation.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide React for the beautiful icons
- MockAPI for the easy-to-use mock API service

---

**Note**: Remember to replace placeholder URLs with your actual deployed URL and GitHub repository URL before submission.
