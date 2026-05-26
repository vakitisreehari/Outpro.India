# Outpro.India Corporate Website

A modern, high-performance corporate website for Outpro.India - Sports & Adventure Event Management company based in Jaipur, India.

## 🚀 Features

- **Responsive Design**: Fully responsive across Mobile, Tablet, and Desktop devices
- **High Performance**: Optimized for speed with target < 2.5s load time
- **SEO Optimized**: Complete SEO implementation with metadata and structured data
- **Modern Tech Stack**: Built with Next.js 14, React 18, TypeScript, and Tailwind CSS
- **Comprehensive Pages**:
  - Home with hero banner, services overview, metrics, portfolio highlights, and testimonials
  - About Us with company story, mission/vision/values, leadership profiles, and team
  - Services with detailed service offerings and process flow
  - Portfolio with gallery and case studies
  - Contact with form and information

## 📋 Project Structure

```
outpro.india/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── about/page.tsx       # About page
│   │   ├── services/page.tsx    # Services page
│   │   ├── portfolio/page.tsx   # Portfolio page
│   │   └── contact/page.tsx     # Contact page
│   ├── components/             # React components
│   │   ├── Navigation.tsx       # Top navigation
│   │   ├── Footer.tsx           # Footer
│   │   ├── home/                # Home page components
│   │   ├── about/               # About page components
│   │   ├── services/            # Services page components
│   │   ├── portfolio/           # Portfolio page components
│   │   └── contact/             # Contact page components
│   └── lib/                    # Utilities and constants
│       ├── utils.ts            # Helper functions
│       └── constants.ts        # Constants
├── public/                     # Static assets
├── .github/                    # GitHub configuration
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── next.config.js             # Next.js config
├── tailwind.config.ts         # Tailwind CSS config
└── README.md                  # This file
```

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React Icons
- **State Management**: Zustand
- **Fonts**: Poppins & JetBrains Mono (Google Fonts)
- **Deployment**: Ready for Vercel, AWS, Google Cloud, or Azure

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm 9+

### Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd outpro.india
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. **Run development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to `http://localhost:3000`

## 📜 Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint
npm run lint:fix         # Fix linting issues
npm run type-check       # Check TypeScript types
npm run format           # Format code with Prettier
npm run export           # Export static site
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize brand colors:
- Primary: Sky Blue (#0ea5e9)
- Accent: Red (#ef4444)
- Dark: Almost Black (#111827)

### Fonts
Fonts are configured in `src/app/layout.tsx`:
- Display/Body: Poppins
- Mono/Code: JetBrains Mono

### Content
- Update company information in `src/lib/constants.ts`
- Modify navigation links in the same file
- Update page content in respective component files

## 🚀 Deployment

### Vercel (Recommended for Next.js)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### AWS / Google Cloud / Azure
1. Build: `npm run build`
2. Deploy the `.next` folder
3. Configure environment variables on hosting platform

## 📊 Performance Metrics

Target specifications:
- ⚡ Load time: < 2.5 seconds
- 📈 Google PageSpeed Score: 90+ (Mobile), 95+ (Desktop)
- 🎯 Lighthouse Score: 90+
- ♿ Accessibility: WCAG 2.1 Level AA

## 🔒 Security

- HTTPS enforced
- Security headers configured
- XSS protection enabled
- Content Security Policy ready

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push and create a Pull Request

## 📄 License

Copyright © 2024 Outpro.India. All rights reserved.

## 📞 Support

For questions and support:
- Email: info@outpro.india
- Phone: +91 XXXXX XXXXX
- Location: Jaipur, Rajasthan, India

## 🔄 Future Enhancements

- [ ] Blog/News section
- [ ] Career page
- [ ] Partner program
- [ ] Advanced booking system
- [ ] Customer testimonials video section
- [ ] Live chat integration
- [ ] Newsletter subscription
- [ ] CRM integration (HubSpot/Zoho)
- [ ] Analytics dashboard
- [ ] Payment gateway integration
