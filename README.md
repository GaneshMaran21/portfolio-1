# Portfolio Website - Ganesh Kumaran S

A modern, responsive portfolio website built with React, featuring smooth animations, dark gradient themes, and glassmorphism effects.

## 🚀 Features

- **Dark Gradient Theme** - Elegant dark color scheme with transparency effects
- **Smooth Animations** - Powered by Framer Motion for seamless scroll effects
- **Responsive Design** - Works perfectly on web, mobile, and tablet
- **Glassmorphism UI** - Modern glass-like containers with backdrop blur
- **Scroll Effects** - Parallax scrolling, rotations, and movement animations
- **Interactive Sections** - Hero, About, Skills, Experience, Projects, Education, Contact

## 📦 Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Icons
- EmailJS (for contact form)

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Add your profile image:
   - Place your profile image at `public/profile.jpg`

3. Configure EmailJS (optional, for contact form):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Update the EmailJS credentials in `src/components/Contact.jsx`:
     - Replace `YOUR_SERVICE_ID`
     - Replace `YOUR_TEMPLATE_ID`
     - Replace `YOUR_PUBLIC_KEY`

4. Start development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── profile.jpg (add your profile image here)
│   ├── resume/
│   └── project-images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🎨 Customization

All personal information, skills, experience, and projects are already configured based on your details. You can update them in the respective component files.

## 📝 Notes

- Profile image should be placed at `public/profile.jpg`
- Resume PDF is located at `public/resume/Ganesh CV  2025.pdf`
- Project images are in `public/project-images/`

## 🌐 Live Demo

Once deployed, your portfolio will be accessible at your deployment URL.

---

Built with ❤️ by Ganesh Kumaran S

