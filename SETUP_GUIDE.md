# 🚀 Complete Setup Guide

This guide will walk you through setting up the Book Management System from scratch.

## Step 1: Setting Up MockAPI

### Create Your MockAPI Account

1. Visit [https://mockapi.io/](https://mockapi.io/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Create a New Project

1. After logging in, click "New Project"
2. Give it a name like "book-management"
3. Click "Create"

### Create the Books Resource

1. In your project, click "+ New Resource"
2. Name it `books` (lowercase, plural)
3. Click "Create"

### Configure the Schema

Add the following fields to your `books` resource:

| Field Name | Type | Options |
|------------|------|---------|
| id | ID | Auto-generated |
| title | String | - |
| author | String | - |
| genre | String | - |
| publicationYear | Number | - |
| description | String | - |
| createdAt | Date | Auto-generated |

### Add Sample Data (Optional)

You can add some sample books to test with:

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "publicationYear": 1925,
  "description": "A classic American novel set in the Jazz Age"
}
```

```json
{
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "genre": "Fiction",
  "publicationYear": 1960,
  "description": "A gripping tale of racial injustice and childhood innocence"
}
```

```json
{
  "title": "1984",
  "author": "George Orwell",
  "genre": "Science Fiction",
  "publicationYear": 1949,
  "description": "A dystopian social science fiction novel"
}
```

### Get Your API Endpoint

1. Click on your `books` resource
2. Copy the endpoint URL (it will look like: `https://[your-id].mockapi.io/api/books`)
3. Remove `/books` from the end - you need just: `https://[your-id].mockapi.io/api`

## Step 2: Local Development Setup

### Clone and Install

```bash
# Navigate to the project directory
cd book-management-system

# Install dependencies
npm install
```

### Configure Environment Variables

1. Create a `.env.local` file in the root directory:

```bash
# On Windows
echo NEXT_PUBLIC_API_URL=https://your-id.mockapi.io/api > .env.local

# On Mac/Linux
echo "NEXT_PUBLIC_API_URL=https://your-id.mockapi.io/api" > .env.local
```

2. Or manually create `.env.local` and add:

```env
NEXT_PUBLIC_API_URL=https://your-id.mockapi.io/api
```

**Important**: Replace `https://your-id.mockapi.io/api` with your actual MockAPI endpoint!

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 3: Testing Locally

### Test All Features

1. **Add a Book**
   - Click "Add Book"
   - Fill in all fields
   - Click "Add Book" button
   - Verify the book appears in the list

2. **Search Books**
   - Type in the search bar
   - Verify results filter correctly

3. **Filter by Genre**
   - Select a genre from dropdown
   - Verify only books of that genre show

4. **Edit a Book**
   - Click "Edit" on any book
   - Modify some fields
   - Click "Update Book"
   - Verify changes are saved

5. **Delete a Book**
   - Click "Delete" on any book
   - Confirm deletion
   - Verify book is removed

## Step 4: Deployment to Vercel

### Prepare for Deployment

1. Make sure all changes are committed:

```bash
git add .
git commit -m "Initial commit - Book Management System"
```

2. Create a GitHub repository:
   - Go to [GitHub](https://github.com)
   - Click "New Repository"
   - Name it `book-management-system`
   - Don't initialize with README (we already have one)
   - Click "Create Repository"

3. Push your code:

```bash
git remote add origin https://github.com/your-username/book-management-system.git
git branch -M main
git push -u origin main
```

### Deploy to Vercel

1. Go to [Vercel](https://vercel.com/)
2. Sign up or log in (you can use your GitHub account)
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Configure the project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)

6. Add Environment Variable:
   - Click "Environment Variables"
   - Add: `NEXT_PUBLIC_API_URL`
   - Value: Your MockAPI endpoint (e.g., `https://your-id.mockapi.io/api`)
   - Click "Add"

7. Click "Deploy"

8. Wait for deployment to complete (usually 1-2 minutes)

9. Your app is live! Copy the URL (e.g., `https://book-management-system.vercel.app`)

### Verify Deployment

1. Visit your deployed URL
2. Test all features:
   - Add a book
   - Edit a book
   - Delete a book
   - Search and filter
3. Test on mobile device
4. Check browser console for errors

## Step 5: Alternative Deployment (Netlify)

If you prefer Netlify:

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up or log in
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Add environment variable:
   - Go to "Site settings" → "Environment variables"
   - Add `NEXT_PUBLIC_API_URL` with your MockAPI endpoint
7. Click "Deploy site"

## Step 6: Submission

### Prepare Your Submission

1. **GitHub Repository URL**: 
   - Example: `https://github.com/your-username/book-management-system`

2. **Live Deployed URL**: 
   - Example: `https://book-management-system.vercel.app`

3. **Update README**:
   - Open `README.md`
   - Replace `[Your Deployed URL Here]` with your actual URL
   - Replace `[Your GitHub URL Here]` with your GitHub URL
   - Commit and push changes

### Submit the Assignment

Visit the submission form:
```
https://docs.google.com/forms/d/e/1FAIpQLSdOutwnDspdl4Xat8cCA2h6F8HpVz1ji1Sna_nWAE0-zafwww/viewform
```

Provide:
- ✅ GitHub repository link
- ✅ Live deployed URL
- ✅ Any additional notes (optional)

## 🎉 Congratulations!

You've successfully set up, developed, and deployed the Book Management System!

## 📞 Need Help?

### Common Issues

**Issue**: API calls failing
- **Solution**: Check your `.env.local` file has the correct API URL
- **Solution**: Verify MockAPI project is active and accessible

**Issue**: Build fails on Vercel
- **Solution**: Make sure all dependencies are in `package.json`
- **Solution**: Check environment variables are set correctly

**Issue**: Changes not showing after deployment
- **Solution**: Clear browser cache
- **Solution**: Trigger a new deployment in Vercel

### Testing Checklist

Before submission, verify:
- [ ] All CRUD operations work (Create, Read, Update, Delete)
- [ ] Search functionality works
- [ ] Genre filter works
- [ ] Application is responsive on mobile
- [ ] No console errors
- [ ] Loading states display correctly
- [ ] Error messages display when API fails
- [ ] Form validation works
- [ ] GitHub repository is public
- [ ] README is updated with correct URLs
- [ ] Live URL is accessible

## 🚀 Bonus Features (Optional)

If you want to go above and beyond:

1. **Pagination**: Add pagination for large book lists
2. **Sorting**: Add ability to sort by title, author, or year
3. **Dark Mode**: Implement dark mode toggle
4. **Book Cover Images**: Add image upload functionality
5. **Export**: Add ability to export book list as CSV
6. **Statistics**: Show statistics (total books, books by genre, etc.)
7. **Favorites**: Add ability to mark books as favorites

Good luck with your assignment! 🎓
