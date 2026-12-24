# Sk Nayaz Ahmed — Portfolio

React and Vite render the portfolio. Express and Node.js handle the contact form, and MongoDB stores messages.

## Run locally

Use Node.js 22.12 or newer. From the portfolio folder, install dependencies and create the backend configuration in PowerShell.

```powershell
npm install
Copy-Item backend/.env.example backend/.env
```

Start your local MongoDB service, or set `MONGODB_URI` in `backend/.env` to your MongoDB Atlas connection string. Include the database name at the end of the path, for example `/portfolio` before any query parameters. The example uses `mongodb://127.0.0.1:27017/portfolio`. Keep the real connection string in `backend/.env`, which Git ignores.

Run these commands in two terminals from the portfolio folder.

```sh
npm run dev:backend
npm run dev:frontend
```

Open the URL Vite prints, usually `http://localhost:5173`. Go to **Contact**, fill in all three fields, and submit. A successful submission appears in the `portfolio.contactMessages` collection in MongoDB Compass or Atlas Data Explorer. Each document includes `name`, `email`, `message`, and `createdAt`.

The API health check is at `http://127.0.0.1:3001/api/health`. If the health check works but a message fails to save, confirm that MongoDB is running and that `MONGODB_URI` includes the intended database and credentials. If you change the backend port, set `$env:CONTACT_API_TARGET = 'http://127.0.0.1:YOUR_PORT'` in the frontend terminal before starting Vite.

## Read contact messages

Email is optional and left off by default. In MongoDB Compass, connect to `mongodb://127.0.0.1:27017`, then open `portfolio` → `contactMessages`. MongoDB creates the collection on the first successful submission. If you chose another database name in `MONGODB_URI`, look there instead. Sort by `{ "createdAt": -1 }` to see the newest messages first.

## Optional email setup for later

The backend can email an inbox copy through personal Gmail without a paid email plan. [Gmail sending limits](https://developers.google.com/workspace/gmail/imap/imap-smtp)

1. If your Gmail account offers App Passwords with 2-Step Verification, create a dedicated app password for this portfolio. [Google’s App Password instructions](https://support.google.com/accounts/answer/185833)
2. Set `GMAIL_ADDRESS` to that Gmail address and `GMAIL_APP_PASSWORD` to the generated password in `backend/.env`. Keep the password out of chat, Git, and the frontend. If you already have a `.env` with a database connection, add the two lines to that file.
3. Restart the backend, send a test from the Contact section, and check your inbox. The notification includes the submission and sets Reply-To to the visitor’s email.

To send through **iCloud Mail** instead, set `ICLOUD_ADDRESS` to your full iCloud Mail address and `ICLOUD_APP_PASSWORD` to an Apple app-specific password in `backend/.env`. Leave the Gmail settings blank if you only use iCloud. The message goes to the sender’s inbox by default. Set `CONTACT_EMAIL_TO` to receive it at a different address. Restart the backend after changing these values. [Apple’s SMTP settings](https://support.apple.com/en-gb/102525) · [Apple’s app-specific passwords](https://support.apple.com/en-us/102654)

MongoDB saves the original message first. Look for `emailNotification` on new `contactMessages` documents. `accepted` means the mail server accepted the email for sending, `failed` means the email attempt reported an error, and `disabled` means email is unconfigured. `pending` means a final outcome has yet to be recorded. With the email variables blank, you can use Send message and read submissions directly in MongoDB Compass.

## Edit the frontend

Start with [portfolio.js](frontend/src/data/portfolio.js). Save your changes while Vite is running to see them in the browser.

| What I want to change | Where to edit |
| --- | --- |
| Hero name, intro, internship availability, or footer location | `name`, `intro`, `availability`, or `location` in `portfolio.js` |
| About heading and paragraphs | `aboutHeading` and `about` in `portfolio.js`. Keep one string per paragraph. |
| Degree, college, years, CGPA, or Class 10/12 results | `degree`, `college`, `years`, `cgpa`, and `results` in `portfolio.js` |
| Tools and topics I’m learning | `skills` and `learning` in `portfolio.js` |
| ACM role, internship, or a new experience | `experience` in `portfolio.js`. Each row is `[role, organizationAndDate, details]`. |
| Projects and their order | `projects` in `portfolio.js`. The page shows items in array order. |
| GitHub, LinkedIn, or a coding profile | `github`, `linkedin`, and `profiles` in `portfolio.js` |
| Awards, hackathons, or certifications | `achievements`, `competitions`, and `certifications` in `portfolio.js`. Copy the shape of the nearest row. Competition rows include a short description. |
| Quotes | `quotes` in `portfolio.js`. Each item has `text` and `author`. |
| Hero photo, About photo, or resume download | Replace `frontend/public/images/hero.jpg`, `frontend/public/images/about.jpg`, or `frontend/public/resume.pdf`. Update the alt text and caption under `heroPhoto` or `aboutPhoto` in `portfolio.js`. Update the URL there too if you rename a file. A file under `frontend/public/images` is available at `/images/filename`. |
| Colors, fonts, spacing, or how the page looks on a phone | [portfolio.css](frontend/src/portfolio.css). Start with the variables in `:root`, then look for `.hero`, `.about-grid`, `.section`, `.footer`, or the media queries. The font links live in `frontend/index.html`. |
| Menu links, page order, or a new page | [App.jsx](frontend/src/App.jsx). Edit `navigation` for menu links, `PortfolioPage` for section order, or `Routes` for page URLs. |
| Contact labels, fields, or messages | [ContactForm.jsx](frontend/src/ContactForm.jsx). If you change a field name or limit, make the corresponding change in [contactMessage.js](backend/src/models/contactMessage.js). |

### Add a project

Copy an existing object inside the `projects` array. Every project uses `name`, `date`, `description`, and `stack` (a list of technology names). Add `url` when you have a public repository. To move a project up or down, move the whole object within the array. Keep a comma between project objects.

### Add a section

1. If the section has a list of items, add that list to `portfolio.js`.
2. In `PortfolioPage` in `App.jsx`, add a `<Section id="my-section" title="My section">` block where it should appear. Use a unique ID and close the block with `</Section>`.
3. To show it in the menu, add `['My section', '/#my-section']` to `navigation`.
4. Check the local preview, then run `npm run build` to catch syntax or import errors.

## Build and hosting

From the portfolio root, build and run the full site with one server.

```sh
npm run build
npm start
```

Open `http://127.0.0.1:3001`. Stop the separate API server first if it is already using that port. Express serves `frontend/dist/` and the API on the same origin. Direct visits to `/quotes` also work. Run `npm run build` again after frontend changes.

For separate frontend hosting, configure the static host to serve `index.html` for client routes and forward `/api/*` to the Express API. The Vite proxy handles forwarding during development.

### Vercel

Use the portfolio folder as the project root. `vercel.json` builds the Vite app to `frontend/dist`, serves `/quotes` on refresh, and lets Vercel run the two Express endpoints in `api/`.

Connect a hosted MongoDB database before publishing the working contact form. The [MongoDB Atlas integration on Vercel](https://vercel.com/marketplace/mongodbatlas/atlas) offers a Free cluster and sets the server-side `MONGODB_URI` for connected projects. Set `MONGODB_DATABASE` to `portfolio` in the project’s environment settings if the generated URI has no database name. Leave the Gmail and iCloud settings blank for MongoDB-only submissions. Keep your local `.env` file out of the deployment.

After deploying, open `/`, `/quotes`, and `/api/health` on the Vercel URL. Send a test message and look for it in the hosted database's `contactMessages` collection.

The layout is inspired by [Anshuman Pati's portfolio](https://anshumanpati.vercel.app/) and its [public repository](https://github.com/anshu2k24/Anshuman-Pati-portfolio). The sample photos were generated for this portfolio.
