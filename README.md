# Smart Bookmark CRUD Application

A full-stack Bookmark Manager with CRUD operations.

## Features
- Add a bookmark (`title`, `url`)
- View all bookmarks
- Update a bookmark
- Delete a bookmark
- Basic URL validation (`http`/`https`)

## Tech Stack
- Backend: Node.js + Express
- Frontend: HTML, CSS, Vanilla JavaScript
- Data store: JSON file (`data/bookmarks.json`)

## Project Structure
```text
CRUP_APP/
  public/
    index.html
    styles.css
    app.js
  data/
    bookmarks.json
  server.js
  package.json
```

## Prerequisites
- Node.js 18+ (recommended: latest LTS)
- npm

## Local Setup
1. Clone the repository:
```bash
git clone <your-repo-url>
cd CRUP_APP
```

2. Install dependencies:
```bash
npm install
```

3. Start the app:
```bash
npm start
```

4. Open in browser:
```text
http://localhost:3000
```

## API Endpoints
- `POST /api/bookmarks`
  - Body:
  ```json
  {
    "title": "OpenAI",
    "url": "https://openai.com"
  }
  ```
- `GET /api/bookmarks`
- `PUT /api/bookmarks/:id`
  - Body:
  ```json
  {
    "title": "Updated title",
    "url": "https://example.com"
  }
  ```
- `DELETE /api/bookmarks/:id`

## Deployment (Render)
1. Push this project to GitHub.
2. In Render, create a new **Web Service** from your GitHub repo.
3. Use these settings:
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Deploy and open the generated Render URL.

Notes:
- This app currently stores data in a local JSON file (`data/bookmarks.json`).
- On many cloud platforms, local file storage is ephemeral. Data may reset on restart/redeploy.
- For persistent production data, migrate to a managed database (PostgreSQL/MongoDB/etc.).

## Submission Checklist
Share:
- Live deployed URL
- Source code repository URL
- This README included in the repository

## License
MIT
