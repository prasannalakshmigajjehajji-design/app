# Admin Access Guide for PRASANNA LAKSHMI

## 🔒 YOUR ADMIN EMAIL (Configured in System)
**Email:** `prasannalakshmitailor@gmail.com`

Only this Google account has admin access. No one else can see or access the admin panel.

---

## 📋 How to Access Your Admin Panel

### Step 1: Click the Gold "Login" Button
- It's in the top-right corner of the website
- Available on all pages (Home, Gallery, About, Contact)

### Step 2: Login with Your Google Account
- You'll be redirected to Google's login page
- Sign in with: `prasannalakshmitailor@gmail.com`
- After successful login, you'll be redirected back to the website

### Step 3: Access Your Admin Panel
- After login, you'll see a new "Admin" link appear in the navigation bar
- Click "Admin" to access your control panel
- Regular users will NEVER see this "Admin" link

---

## 🎯 What You Can Do in Admin Panel

### 1. **Bulk Upload Images (Up to 100 at once)**
   - Click "Select Images" button
   - Choose multiple images from your computer
   - All images will be uploaded automatically
   - Each image becomes a design in your gallery

### 2. **Mark Designs as Popular**
   - Click "Mark Popular" button on any design
   - Popular designs get a gold "POPULAR" badge
   - Helps customers see your best work

### 3. **Mark Designs as New**
   - Click "Mark New" button on any design
   - New designs get a green "NEW" badge
   - Highlights recent additions

### 4. **Delete Designs**
   - Click "Delete" button on any design
   - Permanently removes the design
   - Use carefully!

---

## 🛡️ Security Features (How Others are Blocked)

### ✅ What Regular Visitors See:
- Home, Gallery, About, Contact pages
- Login button
- All designs in gallery
- WhatsApp contact buttons

### ❌ What Regular Visitors CANNOT See:
- "Admin" link in navigation (completely hidden)
- Admin panel page
- Bulk upload option
- Edit/Delete design buttons
- Mark Popular/New buttons

### 🔐 How Protection Works:
1. **Frontend Protection**: Admin link only shows if `is_admin = true`
2. **Backend Protection**: All admin API endpoints check user authentication
3. **Database Protection**: Only your email (`prasannalakshmitailor@gmail.com`) gets `is_admin = true`

---

## 📱 Quick Access URLs

- **Website Home**: https://embroidery-designs-1.preview.emergentagent.com
- **Gallery**: https://embroidery-designs-1.preview.emergentagent.com/gallery
- **Admin Panel**: https://embroidery-designs-1.preview.emergentagent.com/admin
  *(Can only access after logging in with your Google account)*

---

## 🆘 Troubleshooting

**Q: I logged in but don't see the "Admin" link**
- Make sure you logged in with `prasannalakshmitailor@gmail.com`
- Try refreshing the page
- Check if you see "Logout" button (confirms you're logged in)

**Q: Can I change the admin email?**
- Yes! Ask the developer to update line 153 in `/app/backend/server.py`
- Current: `admin_email = "prasannalakshmitailor@gmail.com"`

**Q: Can I add multiple admin users?**
- Yes! The developer can modify the code to support multiple admin emails

**Q: Is my data safe?**
- Yes! All admin endpoints require authentication
- Only your Google account can access admin features
- Regular users are blocked by both frontend and backend

---

## 💡 Tips for Bulk Upload

1. **Organize Your Images First**
   - Rename images with descriptive names (e.g., "bridal_design_1.jpg")
   - The filename will become the design name

2. **Recommended Image Format**
   - Format: JPG or PNG
   - Size: 500KB - 2MB per image (for fast loading)
   - Resolution: 800x800 to 1200x1200 pixels

3. **After Upload**
   - All designs appear in "General" category initially
   - You can edit each design to:
     - Update name in Kannada/Telugu
     - Change category
     - Add descriptions
     - Set price and time estimates

4. **Best Practice**
   - Upload 10-20 images at a time
   - Wait for success message before uploading more
   - Mark your best designs as "Popular"
   - Mark recent uploads as "New"

---

**Your website is ready! Start by uploading your embroidery designs.** 🎉
