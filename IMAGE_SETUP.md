# Image Setup Guide

## Where to Add Images

### 1. Profile Photo (REQUIRED) ⭐

**Location:** `public/profile.jpg`

**Current Status:** ❌ Missing - You need to add this!

**Instructions:**
- Place your profile photo at: `public/profile.jpg`
- Recommended size: 800x800px or larger (square format works best)
- Supported formats: JPG, JPEG, PNG, WEBP
- The image will appear in the Hero section with a circular border

**Code Reference:** 
- File: `src/components/Hero.jsx` (line 4)
- Currently expects: `/profile.jpg`

---

### 2. Project Images (ALREADY COPIED) ✅

**Location:** `public/project-images/`

**Current Status:** ✅ Already added!

**Structure:**
```
public/
  └── project-images/
      ├── project1/          (MoneyX app images)
      │   ├── Screenshot 2025-12-21 at 12.54.51 PM.png ✅
      │   ├── Screenshot 2025-12-21 at 12.55.26 PM.png ✅
      │   ├── Screenshot 2025-12-21 at 12.55.43 PM.png ✅
      │   ├── Screenshot 2025-12-21 at 12.56.20 PM.png ✅
      │   └── Screenshot 2025-12-21 at 12.56.46 PM.png ✅
      │
      └── project2/          (Portfolio/Gem images)
          ├── Screenshot 2025-12-21 at 12.57.40 PM.png ✅
          ├── Screenshot 2025-12-21 at 12.59.05 PM.png ✅
          ├── Screenshot 2025-12-21 at 12.59.27 PM.png ✅
          └── Screenshot 2025-12-21 at 12.59.49 PM.png ✅
```

**Code Reference:**
- File: `src/components/Projects.jsx` (lines 7-18)
- These are already configured and working!

---

## Quick Setup Steps

### Step 1: Add Profile Image

1. Copy your profile photo
2. Rename it to `profile.jpg` (or convert if needed)
3. Place it in the `public/` folder
4. Final path should be: `public/profile.jpg`

### Step 2: Verify Project Images (Optional)

The project images are already in place. If you want to replace them:
- Keep the same file names, OR
- Update the file paths in `src/components/Projects.jsx` if you use different names

---

## File Structure Overview

```
portfolio/
├── public/
│   ├── profile.jpg          ⚠️ ADD THIS FILE
│   ├── project-images/      ✅ Already set up
│   │   ├── project1/        ✅ Images ready
│   │   └── project2/        ✅ Images ready
│   └── resume/              ✅ Resume ready
│       └── Ganesh CV 2025.pdf
└── src/
    └── components/
        ├── Hero.jsx         (uses profile.jpg)
        └── Projects.jsx     (uses project-images)
```

---

## Testing

After adding the profile image, verify:
1. The Hero section displays your profile photo
2. Project images display correctly in the Projects section
3. All images load without errors in the browser console

