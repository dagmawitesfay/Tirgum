<p align="center">
  <img src="public/images/logo/tirgum-logo.svg" alt="Tirgum" width="220">
</p>

<p align="center">
  <strong>Official letters, explained in your language.</strong>
</p>

<p align="center">
  <a href="https://tirgum.onrender.com"><strong>Live demo</strong></a> ·
  <a href="#getting-started">Run it locally</a> ·
  <a href="https://github.com/dagmawitesfay/Tirgum/issues">Report a bug</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?logo=googlegemini&logoColor=white" alt="Google Gemini">
</p>

![Design preview of Tirgum on desktop and mobile](public/images/tirgum-landing-hero.png)

<p align="center"><em>Design preview</em></p>

## Why Tirgum?

A letter from a government office, clinic, landlord, or school can be hard to understand, especially in a second language. Missing what it asks for can mean losing benefits or missing a deadline.

*Tirgum* means "translation" in Amharic. Upload a photo or PDF of a letter, and the app explains what it means, when you need to act, what to do next, and where to get free or low-cost help around Boston.

## Features

- **Plain-language explanations** in English, Amharic (አማርኛ), or Spanish
- **Photo or PDF upload** (JPG, PNG, or PDF, up to 10 MB)
- **Deadlines and consequences** pulled out of the letter, so you know what happens if you wait
- **Step-by-step actions** and definitions of difficult terms
- **Urgency labels** (urgent, soon, no rush) with a dashboard of upcoming deadlines
- **Help organization directory** with languages offered, location, hours, fees, and what to bring
- **"Matches your letter" badges** on organizations related to letters you've uploaded
- **Private accounts** where each user sees only their own letters

## How it works

```mermaid
flowchart LR
    A[Upload a photo or PDF] --> B[Gemini reads the letter]
    B --> C[Structured JSON: summary, deadline, steps, key terms]
    C --> D[(MongoDB)]
    D --> E[Dashboard and letter page]
```

The server asks Gemini for a response that follows a fixed JSON schema, so every letter comes back in the same shape. Unreadable photos and non-letters are rejected with a message asking the user to try again.

## Privacy

- Uploaded files are held in memory only while they're processed. **The image or PDF is never saved** to disk or to the database.
- The file is sent to Google's Gemini API to be read.
- Only the explanation is stored. The AI is instructed to leave out case numbers, Social Security numbers, account IDs, dates of birth, addresses, and the recipient's name.
- Passwords are hashed with bcrypt.

> Tirgum helps you understand a letter. It is not legal advice, and AI can make mistakes. Check important dates against the original letter.

## Tech stack

| Layer          | Tools                                      |
| -------------- | ------------------------------------------ |
| Server         | Node.js, Express                           |
| Views          | EJS, Tailwind CSS v4                       |
| Database       | MongoDB, Mongoose                          |
| Authentication | Passport (local strategy), bcrypt          |
| Sessions       | express-session, connect-mongo             |
| File uploads   | Multer (in-memory storage)                 |
| AI             | Google Gemini API (`@google/genai`)        |

## Getting started

### Prerequisites

- Node.js 20.19 or newer
- A MongoDB database (local, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)
- A [Gemini API key](https://aistudio.google.com/apikey)

### Installation

1. **Clone and install**

   ```bash
   git clone https://github.com/dagmawitesfay/Tirgum.git
   cd Tirgum
   npm install
   ```

2. **Add your environment variables** in a new file, `config/.env`

   ```env
   PORT=3000
   MONGODB_CONNECTIION=mongodb://127.0.0.1:27017/tirgum
   SESSION_SECRET=replace-with-a-long-random-string
   GEMINI_API_KEY=your-gemini-api-key
   ```

   > `MONGODB_CONNECTIION` (with the double "I") is the name the code expects.

3. **Load the help organizations**

   ```bash
   node scripts/helporg.js
   ```

   This replaces any help organizations already in the database.

4. **Start the app**

   ```bash
   npm start
   ```

   Then open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm start`         | Runs the server with nodemon         |
| `npm run build:css` | Builds the Tailwind stylesheet       |
| `npm run watch:css` | Rebuilds the stylesheet as you edit  |

## Routes

| Method | Path                    | Description                     | Login required |
| ------ | ----------------------- | ------------------------------- | :------------: |
| GET    | `/`                     | Landing page                    |                |
| GET    | `/sample`               | Example of an explained letter  |                |
| GET    | `/signup`, `/login`     | Account forms                   |                |
| POST   | `/signup`, `/login`     | Create an account or log in     |                |
| POST   | `/logout`               | Log out                         |                |
| GET    | `/dashboard`            | Your letters and deadlines      |       ✓        |
| GET    | `/letters/new`          | Upload form                     |       ✓        |
| POST   | `/document-upload`      | Analyze and save a letter       |       ✓        |
| GET    | `/letters/:id`          | One letter, explained           |       ✓        |
| DELETE | `/letters/:id`          | Delete a letter                 |       ✓        |
| GET    | `/helporganization`     | Help organization directory     |       ✓        |
| GET    | `/helporganization/:id` | Organization details            |       ✓        |

## Project structure

```
Tirgum/
├── config/        # Database connection and Passport setup
├── controllers/   # Request handlers
├── middleware/    # Auth guards and file upload rules
├── models/        # Mongoose models: User, Letter, Help, SampleLetter
├── public/        # CSS, images, client-side JavaScript
├── routes/        # Express routes
├── scripts/       # Database seed scripts
├── services/      # Gemini integration
├── views/         # EJS templates
└── server.js      # App entry point
```

## Roadmap

- [ ] Save progress when you check off a step
- [ ] Take a photo directly from the upload page
- [ ] Upload letters with multiple pages
- [ ] Translate the interface, not only the explanation

## Author

Built by [@dagmawitesfay](https://github.com/dagmawitesfay).

## License

Distributed under the ISC License.
