**Dhiyaneswaran V — Portfolio **

A responsive personal portfolio built with React, Vite, and Lucide React. The design uses a clean neo-editorial visual style with a warm light theme, coral accents, responsive layouts, and an optional dark mode.
Live Preview
After deploying the project, add your Vercel deployment URL here:

https://myportfolio-khaki-nu-94.vercel.app/


**Features**

- Responsive layout for desktop, tablet, and mobile screens
- Light theme by default with a light/dark theme toggle
- Mobile navigation menu
- Intro and about sections
- Professional experience and internship timeline/cards
- Technical skills and professional abilities
- Education section
- Email and phone contact links
- Downloadable resume PDF (public/resume.pdf)
- Smooth, accessible interactions and reduced-motion support
- 
**Built With**
  
- React 18
- Vite 6
- JavaScript (ES modules)
- Lucide React icons
- CSS3

  
**Project Structure**

dhiyaneswaran-portfolio-v2/
├── public/
│   └── resume.pdf        # Downloadable resume
├── src/
│   ├── main.jsx          # Portfolio content and React application
│   └── styles.css        # Responsive styling and themes
├── index.html            # HTML entry point
├── package.json          # Dependencies and scripts
└── .gitignore


**Run Locally**

1. Install Node.js
Install a current LTS version of Node.js from the official Node.js website: https://nodejs.org/
2. Open the project folder
Open the extracted project folder in VS Code, then open its integrated terminal.
3. Install dependencies
npm install
Windows PowerShell note: If PowerShell blocks npm.ps1 because script execution is disabled, use the Windows command shim instead:
**npm.cmd install**
4. Start the development server
**npm run dev**
On Windows PowerShell, you can also run:
**npm.cmd run dev**
Open the local address printed by Vite in your browser (usually http://localhost:5173).
Production Build
Create an optimized production build:
**npm run build**
On Windows PowerShell, use npm.cmd run build if needed. Vite writes the production files to the dist/ folder.

**To preview the production build locally:
npm run preview
Deploy to Vercel**
1. Extract the project ZIP and open the project folder.
2. Create a Git repository and push the project to a GitHub repository you own or have write access to.
3. Sign in to Vercel and choose Add New → Project.
4. Import the GitHub repository.
5. Confirm the build settings:
   - Framework Preset: Vite
   - Build Command: npm run build
   - Output Directory: dist
   - Install Command: npm install
6. Select Deploy.
Vercel generally detects the Vite settings automatically. After deployment, future pushes to the connected branch trigger new deployments.
**Git commands**
Run these from the project folder (replace the remote URL with your own repository URL):
**git init
git add .
git commit -m "Add portfolio version 2"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main**

If origin is already configured, update it rather than adding it again:

**git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git**

Make sure the GitHub account authenticated on your computer has permission to push to that repository.
