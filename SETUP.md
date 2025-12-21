# Setup Instructions

## Important: Add Your Profile Image

1. Place your profile photo at: `public/profile.jpg`
   - The image should be square or close to square for best results
   - Recommended size: 800x800px or larger
   - Supported formats: JPG, PNG, WEBP

## EmailJS Configuration (Optional - for Contact Form)

If you want the contact form to work:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Update `src/components/Contact.jsx` with your credentials:
   - Replace `YOUR_SERVICE_ID` with your service ID
   - Replace `YOUR_TEMPLATE_ID` with your template ID
   - Replace `YOUR_PUBLIC_KEY` with your public key

## Install Dependencies

Run:
```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

The portfolio will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

