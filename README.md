# jigar_portfolio
# Jigar Kalariya — Developer Portfolio

Responsive dark-themed portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4 and Framer Motion.

## Requirements
- Node.js 20.9+ (Node.js 22 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Deploy to Vercel
1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com and choose Add New → Project.
3. Import your GitHub repository.
4. Keep the detected Next.js preset and default build settings.
5. Click Deploy. No environment variables are required for the default mailto contact action.
6. Push future changes to the connected branch; Vercel will deploy automatically.

## Customize
- Edit text and project data in `components/portfolio-data.ts`.
- Replace `public/Jigar_Kalariya_Resume.pdf` to update the resume download.
- The contact CTA opens the visitor's email client with a prefilled message. For server-side form delivery, connect an email provider or your AWS API Gateway/Lambda endpoint and add validation and rate limiting.
- Update social links in `components/portfolio-data.ts`.

Professional application projects intentionally have no repository links. GitHub links are shown for cloud, DevOps and cybersecurity lab projects.
