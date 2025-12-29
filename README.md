# FreshFlow - Fresh Produce Marketplace 🌿

A modern React + TypeScript application for selling fresh perishable products with AI-powered shopping assistance.

## ✨ Features

- Browse fresh products by category
- Real-time inventory management
- Shopping cart functionality
- AI Concierge for personalized recommendations
- Responsive design
- Built with React, TypeScript, and Vite

## 🚀 Quick Deploy to Vercel

### Step 1: Setup GitHub Repository
1. Go to GitHub and create a new repository
2. Upload all files from this project
3. Commit changes

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. **Important:** Add Environment Variable:
   - Name: `GEMINI_API_KEY`
   - Value: Your Google AI Studio API key
   - Environment: Select "All"
5. Click "Deploy"

### Step 3: Get Your API Key
If you don't have a GEMINI_API_KEY:
1. Go to [aistudio.google.com](https://aistudio.google.com/)
2. Sign in with Google account
3. Click "Get API Key"
4. Copy the key
5. Add it to Vercel Environment Variables

## 💻 Run Locally

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file in root directory:
```
GEMINI_API_KEY=your_actual_api_key_here
```

3. Start development server:
```bash
npm run dev
```

4. Open browser and go to:
```
http://localhost:3000
```

## 📁 Project Structure

```
fresh-sprouts/
├── src/
│   └── index.tsx          # Entry point
├── components/
│   ├── Header.tsx         # Navigation header
│   ├── ProductGrid.tsx    # Product listing
│   ├── Cart.tsx           # Shopping cart
│   └── AIConcierge.tsx    # AI chat interface
├── App.tsx                # Main app component
├── App.css                # Global styles
├── types.ts               # TypeScript types
├── constants.ts           # Product data
├── package.json           # Dependencies
├── vite.config.ts         # Vite configuration
├── vercel.json            # Vercel deployment config
└── README.md              # This file
```

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Google Generative AI** - AI features
- **Vercel** - Deployment platform

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🔧 Troubleshooting

### Issue: Build fails on Vercel
**Solution:** Make sure GEMINI_API_KEY is added in Environment Variables

### Issue: Components not found
**Solution:** Ensure components folder exists with all 4 files

### Issue: Blank page after deployment
**Solution:** Check browser console for errors, verify API key is set

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, email your-email@example.com or create an issue in the repository.

---

Made with ❤️ for fresh produce lovers
```
