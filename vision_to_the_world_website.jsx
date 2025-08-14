Vision-to-the-world-website/
├─ public/
│  ├─ logo.png               # Add your logo here
│  ├─ images/                # Folder for all static images, photos, videos
│  │   ├─ destination1.jpg
│   │   ├─ destination2.jpg
│   │   ├─ destination3.jpg
│   │   ├─ blog1.jpg
│   │   ├─ blog2.jpg
│   │   ├─ video1.mp4
│   │   └─ video2.mp4
├─ src/
│  ├─ pages/
│  │  └─ index.jsx
│  └─ components/
├─ package.json
├─ tailwind.config.js
├─ next.config.js
└─ README.md   # Added instructions for GitHub upload

--- README.md ---
# Vision To The World Website

## Steps to upload to GitHub and deploy

1. Create a new repository on GitHub.
2. Clone the repository to your local machine.
3. Copy all the files from `Vision-to-the-world-website` into the cloned folder.
4. Open a terminal and navigate to the folder.
5. Run the following commands:
   ```bash
   git add .
   git commit -m "Initial commit of Vision To The World website"
   git push origin main
   ```
6. Once uploaded, you can connect the GitHub repository to Vercel or Netlify for deployment.

## Run Locally
1. Make sure Node.js is installed.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Visit `http://localhost:3000` in your browser.

This setup allows you to just upload the folder to GitHub and deploy without coding changes.
