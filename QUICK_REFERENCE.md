# 📋 Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🔗 Important URLs

- **Local Development**: http://localhost:3000
- **MockAPI**: https://mockapi.io/
- **Vercel**: https://vercel.com/
- **GitHub**: https://github.com/

## 📝 Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://your-id.mockapi.io/api
```

## 🎯 Assignment Requirements Checklist

### Core Features
- [x] View list of books
- [x] Add new books
- [x] Edit existing books
- [x] Delete books
- [x] Search by title or author
- [x] Filter by genre
- [x] API integration (MockAPI)
- [x] Loading states
- [x] Error handling
- [x] Form validation
- [x] Responsive design

### Technical Requirements
- [x] React-based (Next.js)
- [x] TypeScript
- [x] Clean component structure
- [x] Proper state management
- [x] API error handling
- [x] Modern styling (Tailwind CSS)

### Deployment Requirements
- [ ] Deployed to Vercel/Netlify
- [ ] Live URL working
- [ ] API integration working in production
- [ ] GitHub repository created
- [ ] README with setup instructions

## 📊 Book Schema

```typescript
interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  publicationYear: number;
  description?: string;
  createdAt?: string;
}
```

## 🎨 Available Genres

- Fiction
- Non-Fiction
- Science Fiction
- Fantasy
- Mystery
- Thriller
- Romance
- Horror
- Biography
- History
- Self-Help
- Other

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get single book |
| POST | `/books` | Create new book |
| PUT | `/books/:id` | Update book |
| DELETE | `/books/:id` | Delete book |

## 📱 Component Structure

```
App (page.tsx)
├── Header
│   └── Add Book Button
├── SearchBar
│   ├── Search Input
│   └── Genre Filter
└── Books Grid
    └── BookCard (multiple)
        ├── Book Info
        ├── Edit Button
        └── Delete Button

BookForm Modal (when open)
├── Form Fields
│   ├── Title
│   ├── Author
│   ├── Genre
│   ├── Publication Year
│   └── Description
└── Action Buttons
    ├── Cancel
    └── Submit
```

## 🎯 Testing Scenarios

### 1. Add Book
```
1. Click "Add Book"
2. Fill: Title, Author, Genre, Year
3. Click "Add Book"
4. Verify book appears in list
```

### 2. Edit Book
```
1. Click "Edit" on any book
2. Modify fields
3. Click "Update Book"
4. Verify changes saved
```

### 3. Delete Book
```
1. Click "Delete" on any book
2. Confirm deletion
3. Verify book removed
```

### 4. Search
```
1. Type in search bar
2. Verify results filter in real-time
3. Clear search
4. Verify all books show
```

### 5. Filter by Genre
```
1. Select genre from dropdown
2. Verify only matching books show
3. Select "All Genres"
4. Verify all books show
```

## 🐛 Common Issues & Solutions

### Issue: API not connecting
**Solution**: Check `.env.local` file exists and has correct URL

### Issue: Books not loading
**Solution**: 
1. Check browser console for errors
2. Verify MockAPI project is active
3. Test API endpoint in browser

### Issue: Build fails
**Solution**:
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Environment variable not working
**Solution**: 
1. Restart dev server after changing `.env.local`
2. Variable must start with `NEXT_PUBLIC_`

## 📦 Project Files Overview

```
book-management-system/
├── app/
│   ├── page.tsx           # Main page (book list)
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── BookCard.tsx       # Book display card
│   ├── BookForm.tsx       # Add/Edit form
│   └── SearchBar.tsx      # Search & filter
├── lib/
│   └── api.ts             # API client
├── .env.local             # Environment variables
├── README.md              # Main documentation
├── SETUP_GUIDE.md         # Detailed setup
└── package.json           # Dependencies
```

## 🎨 Color Scheme

- **Primary**: Blue (#2563eb)
- **Secondary**: Purple (#9333ea)
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Background**: Gray (#f9fafb)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2 columns)
- **Desktop**: > 1024px (3 columns)

## 🚀 Deployment Checklist

Before deploying:
- [ ] All features tested locally
- [ ] No console errors
- [ ] Environment variables configured
- [ ] Code committed to GitHub
- [ ] README updated with URLs
- [ ] Build succeeds (`npm run build`)

After deploying:
- [ ] Live URL accessible
- [ ] All features work in production
- [ ] API calls successful
- [ ] Responsive on mobile
- [ ] No production errors

## 📧 Submission Checklist

- [ ] GitHub repository link
- [ ] Live deployed URL
- [ ] README with setup instructions
- [ ] All features working
- [ ] Code is clean and commented
- [ ] No console errors
- [ ] Responsive design verified

## 🎓 Submission Form

```
https://docs.google.com/forms/d/e/1FAIpQLSdOutwnDspdl4Xat8cCA2h6F8HpVz1ji1Sna_nWAE0-zafwww/viewform
```

---

**Good luck with your assignment! 🎉**
