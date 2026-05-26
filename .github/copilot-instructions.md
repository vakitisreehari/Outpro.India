## Workspace Setup & Development Guidelines

### Project Overview
This is a corporate website for Outpro.India - a sports and adventure event management company based in Jaipur, India.

### Quick Start
1. Run `npm install` to install dependencies
2. Run `npm run dev` to start development server
3. Open http://localhost:3000 in your browser

### Project Structure
- **src/app**: Page routes and layouts
- **src/components**: React components organized by feature
- **src/lib**: Utilities and constants
- **public**: Static assets and images

### Key Technologies
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Lucide React for icons

### Customization Points
1. **Brand Colors**: Edit `tailwind.config.ts`
2. **Company Info**: Edit `src/lib/constants.ts`
3. **Page Content**: Edit respective component files
4. **Navigation**: Update `src/lib/constants.ts`

### Performance Targets
- Load time: < 2.5s
- PageSpeed Score: 90+ Mobile, 95+ Desktop
- Lighthouse: 90+

### Next Steps
1. Replace placeholder images with actual images
2. Update company information with real details
3. Integrate analytics (Google Analytics 4)
4. Set up contact form backend
5. Deploy to Vercel, AWS, or preferred platform
6. Configure domain and SSL

### Build & Deploy
```bash
npm run build    # Build for production
npm start        # Run production server
npm run export   # Export static site
```

### Additional Resources
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs/
