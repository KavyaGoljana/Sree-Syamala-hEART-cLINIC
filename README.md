# Sree Syamala Heart Clinic Website

A modern, interactive React website for Dr. Mukhesh V. Rao's cardiology clinic. Built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first, fully responsive layout
- **Online Appointment Booking**: Interactive appointment booking modal with date/time selection
- **Doctor Profile**: Comprehensive information about Dr. Mukhesh V. Rao and his expertise
- **Services Showcase**: Detailed listing of all cardiac services offered
- **Patient Testimonials**: Carousel of patient reviews and ratings
- **Contact Information**: Complete clinic details, operating hours, and location
- **Modern UI**: Professional design with smooth animations and transitions

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "Doctor kosam"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The website will open automatically at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx        # Navigation header with responsive menu
│   ├── Hero.jsx          # Hero section with call-to-action
│   ├── About.jsx         # Doctor profile and clinic information
│   ├── Services.jsx      # Services offered
│   ├── Appointments.jsx  # Appointment booking modal/form
│   ├── Testimonials.jsx  # Patient testimonials carousel
│   ├── Contact.jsx       # Contact information and map
│   └── Footer.jsx        # Footer with links and info
├── App.jsx              # Main app component
├── main.jsx             # React entry point
└── index.css            # Global styles with Tailwind directives

Configuration files:
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
├── package.json         # Project dependencies
└── index.html           # HTML entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Customization

### Doctor Information
Update doctor details in:
- `src/components/About.jsx` - Doctor profile section
- `src/components/Hero.jsx` - Hero tagline

### Contact Information
Update clinic details in:
- `src/components/Contact.jsx` - Address, phone, email, hours
- `src/components/Header.jsx` - Phone number in header

### Services
Modify services list in:
- `src/components/Services.jsx` - Add/remove services and descriptions

### Testimonials
Add/edit patient reviews in:
- `src/components/Testimonials.jsx` - Testimonials array

### Colors
Customize the primary color scheme in:
- `tailwind.config.js` - Cardiac color palette (currently red/cardiac theme)

## Features to Consider Adding

- Backend integration for appointment storage
- Email notifications for appointment confirmations
- Patient portal for managing appointments
- Blog section for health tips
- Insurance and payment information
- Integration with calendar systems (Google Calendar, Outlook)
- WhatsApp integration for appointment booking

## Deployment

### Netlify
This project is ready for Netlify deployment with the included `netlify.toml` file.

Use these settings if you connect the repo manually:
- Build command: `npm run build`
- Publish directory: `dist`

The redirect rule keeps React Router routes working on refresh and direct page loads.

### Build for Production
```bash
npm run build
```

The `dist` folder contains the production-ready files.

### Deployment Options
- **Vercel** - Recommended for React apps
- **Netlify** - Easy deployment with CI/CD
- **AWS Amplify**
- **GitHub Pages**
- **Traditional Hosting** - Deploy `dist` folder to any static hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with React Router (ready to implement)
- Image optimization with next-gen formats (ready to implement)
- Lazy loading of components
- Optimized bundle size with Vite

## License

This project is created for Dr. Mukhesh V. Rao's Sree Syamala Heart Clinic.

## Support

For inquiries or modifications, contact:
- **Phone**: +91 99899 64422
- **Email**: dr.mukheshrao@gmail.com

---

Built with ❤️ for better cardiac care
