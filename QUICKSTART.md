# 🚀 Quick Start Guide

## ⚡ Start in 30 Seconds

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# Done! Open http://localhost:3001
```

---

## 📝 Using the App

### Create a Post

1. Click **"✚ New Post"** button
2. Fill in Title, Author, Category, and Content
3. Use **Markdown** for formatting (bold, lists, code, etc.)
4. Click **"✓ Post"** to publish

### Edit a Post

1. Select a post from the list
2. Click the **"✎ Edit"** button
3. Make your changes
4. Click **"✓ Update"**

### Delete a Post

1. Select a post
2. Click **"🗑️ Delete"**
3. Confirm the deletion

### Search Posts

1. Type in the **search box** at the top
2. Search works across:
   - Post titles
   - Author names
   - Categories
   - Post content

### Sort Posts

1. Use the **Sort by** dropdown
2. Options:
   - 📅 Newest First (default)
   - 📅 Oldest First
   - A-Z Title
   - Z-A Title
   - 👤 Author (A-Z)

### Add Comments

1. Open a post
2. Scroll down to "Comments" section
3. Enter your name and comment
4. Click "Post Comment"

---

## 🌐 Deploy to Production

### Option 1: Vercel (Easiest, Recommended)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Follow the prompts
# Your site will be live in minutes!
```

### Option 2: Netlify

```bash
# 1. Build the app
npm run build

# 2. Deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages (Free)

```bash
# See DEPLOYMENT.md for full steps
# (requires GitHub repository)
```

**See [DEPLOYMENT.md](DEPLOYMENT.md) for 5+ other deployment options**

---

## 📚 Documentation

- **[README.md](README.md)** - Main overview
- **[PRODUCTION.md](PRODUCTION.md)** - Production features
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment guide
- **[PRODUCTION_READY.md](PRODUCTION_READY.md)** - Implementation summary

---

## 💻 Development Commands

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run preview   # Test production build locally
```

---

## ✨ Features at a Glance

| Feature        | How to Use                      |
| -------------- | ------------------------------- |
| 📝 Create Post | Click "✚ New Post"              |
| ✏️ Edit Post   | Select post → Click "✎ Edit"    |
| 🗑️ Delete Post | Select post → Click "🗑️ Delete" |
| 🔍 Search      | Type in search box              |
| ↕️ Sort        | Use "Sort by" dropdown          |
| 💬 Comments    | Scroll to bottom of post        |
| 🏷️ Categories  | Select when creating post       |
| ⌨️ Markdown    | Use markdown syntax in content  |

---

## 🎨 Markdown Examples

````markdown
# Heading 1

## Heading 2

### Heading 3

**Bold text**
_Italic text_
~~Strikethrough~~

- Bullet list
- Item 2

1. Numbered list
2. Item 2

[Link text](https://example.com)

`code snippet`

`code block`

> Blockquote
````

---

## 🔒 Tips

- **Save Locally**: Your posts are saved to your browser's local storage
- **Backup**: Export and backup your browser's localStorage periodically
- **Keyboard Navigation**: Use Tab to navigate, Enter to select items
- **Mobile**: Works great on phones and tablets

---

## ❓ FAQ

**Q: Where are my posts saved?**
A: In your browser's localStorage. They persist even after closing the browser.

**Q: Can I backup my posts?**
A: Yes, use browser developer tools (F12) → Application → Local Storage → Export

**Q: Does it work offline?**
A: Yes! Once loaded, it works completely offline.

**Q: Can I use markdown?**
A: Yes! Full markdown support for formatting, code, links, images, etc.

**Q: How do I deploy?**
A: See [DEPLOYMENT.md](DEPLOYMENT.md) for easy deployment to Vercel, Netlify, or others.

---

## 🐛 Troubleshooting

**Issue: Posts not saving**

- Clear browser cache: Ctrl+Shift+Delete
- Check if localStorage is enabled
- Try a different browser

**Issue: Styles look weird**

- Clear cache and reload: Ctrl+Shift+R
- Restart dev server: npm run dev

**Issue: Build fails**

- Delete node_modules: `rm -r node_modules`
- Reinstall: `npm install`
- Try again: `npm run build`

---

## 🎯 Next Steps

1. **Explore** - Create some test posts
2. **Test** - Try all features
3. **Deploy** - Follow deployment guide
4. **Share** - Tell others about it!
5. **Feedback** - Let us know what you think

---

## 📞 Need Help?

- Check the [DEPLOYMENT.md](DEPLOYMENT.md) file
- Review the [PRODUCTION.md](PRODUCTION.md) file
- Check browser console for errors (F12)
- Look at example markdown above

---

**Ready to start? Run `npm run dev` now! 🚀**
