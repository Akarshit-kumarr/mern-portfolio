# Installation Note

Run `npm install` inside this folder to generate `package-lock.json`.

```bash
cd server
cp .env.example .env
# Edit .env — add your MONGODB_URI
npm install
npm run dev     # development (nodemon)
npm start       # production
```
