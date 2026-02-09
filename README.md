# OOP Interactive Guide

An interactive guide to learn Object-Oriented Programming concepts with hands-on examples.

## 🚀 Quick Start

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run locally:**
   ```bash
   npm run dev
   ```
   Open http://localhost:5173 in your browser

3. **Build for production:**
   ```bash
   npm run build
   ```

## 📦 Deploy to GitHub Pages

### Option 1: Automatic Deployment (Recommended)

This repo is set up to automatically deploy when you push to the `main` branch.

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Name it `oop-guide` (or whatever you prefer)
   - Don't initialize with README, .gitignore, or license

2. **Push your code:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/oop-guide.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repo settings: `https://github.com/YOUR-USERNAME/oop-guide/settings/pages`
   - Under "Source", select "GitHub Actions"
   - The workflow will automatically run and deploy!

4. **Access your site:**
   - Your site will be live at: `https://YOUR-USERNAME.github.io/oop-guide/`
   - Wait 1-2 minutes for the first deployment

### Option 2: Manual Deployment

```bash
npm run build
# Then manually upload the `dist` folder contents to your hosting
```

## 🎓 Use in Canvas LMS

Once deployed, you can embed it in Canvas:

1. In Canvas, go to your course page
2. Click "Edit"
3. Switch to HTML editor
4. Add this code:
   ```html
   <iframe 
     src="https://YOUR-USERNAME.github.io/oop-guide/" 
     width="100%" 
     height="900px" 
     frameborder="0">
   </iframe>
   ```

Or add it as an External Tool URL: `https://YOUR-USERNAME.github.io/oop-guide/`

## 📝 Customization

- Edit `src/App.jsx` to modify content
- Update `vite.config.js` if you change the repo name (change the `base` path)
- Customize colors in `src/App.jsx` (Tailwind classes)

## 🛠️ Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
- GitHub Pages (hosting)

## 📄 License

Feel free to use and modify for educational purposes!
