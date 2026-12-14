# VibeStream Backend

VibeStream is the backend API for a music website. It provides account
registration and authentication, artist-only music uploads and album
management, and authenticated music and album browsing. MongoDB stores user,
music, and album records; uploaded audio files are stored with ImageKit.

## Features

- Register and log in with a username or email and password.
- Hash passwords with bcrypt and authenticate requests with a JWT in a cookie.
- Support `user` and `artist` account roles.
- Let artists upload audio to ImageKit and create or delete music and albums.
- Let authenticated users and artists browse music and albums.
- Store users, music, and albums in MongoDB with Mongoose.

## Tech Stack

- **Runtime:** Node.js
- **API:** Express
- **Database/ODM:** MongoDB and Mongoose
- **Authentication:** JSON Web Tokens, bcryptjs, and cookie-parser
- **Audio storage:** ImageKit
- **Uploads:** Multer (in-memory file handling)

## Project Structure

```text
.
├── server.js
└── src/
    ├── app.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── music.contoller.js
    ├── db/
    │   └── db.js
    ├── middlewares/
    │   └── auth.middleware.js
    ├── models/
    │   ├── album.model.js
    │   ├── music.model.js
    │   └── user.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── music.routes.js
    └── services/
        └── storage.service.js
```

- `server.js` loads environment variables, connects to MongoDB, and starts the
  server on port `3000`.
- `src/app.js` configures Express middleware and mounts the API routers.
- `src/routes/` defines authentication and music endpoints.
- `src/controllers/` implements endpoint behavior.
- `src/middlewares/` verifies JWT cookies and restricts artist-only actions.
- `src/models/` defines the Mongoose user, music, and album schemas.
- `src/db/` connects to MongoDB.
- `src/services/` uploads audio files to ImageKit.

## Installation and Setup

### Prerequisites

- Node.js and npm
- A MongoDB connection URI (local or hosted)
- An ImageKit private key

1. Fork and clone this repository:

   ```bash
   git clone https://github.com/<your-username>/VibeStream.git
   cd VibeStream
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and configure the required
   variables (see below).

4. Start the server:

   ```bash
   npm start
   ```

   For development, run `npm run dev`. The server listens on
   `http://localhost:3000`.

## `.env` Configuration

Create a `.env` file in the repository root. Do not commit real credentials.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/vibestream
JWT_SECRET=replace_with_a_long_random_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

- `MONGO_URI` — MongoDB connection string.
- `JWT_SECRET` — secret used to sign and verify authentication tokens.
- `IMAGEKIT_PRIVATE_KEY` — ImageKit private key used for audio uploads.

## API Routes

Authentication tokens are set in the `token` cookie on registration and login.
Routes marked **Authenticated** require a valid token; **Artist** routes also
require an account with the `artist` role. Authentication middleware accepts
both `user` and `artist` roles for general authenticated routes.

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register an account; accepts `username`, `email`, `password`, and optional `role` (`user` by default, or `artist`). |
| `POST` | `/api/auth/login` | Log in with `username` or `email` and `password`; sets the token cookie. |
| `POST` | `/api/auth/logout` | Clear the token cookie. |
| `DELETE` | `/api/auth/delete-account` | **Authenticated.** Delete the current account and clear its token cookie. |
| `POST` | `/api/music/upload` | **Artist.** Upload a single audio file in the `music` multipart form field with a `title`. |
| `POST` | `/api/music/album` | **Artist.** Create an album with a `title` and optional `musics` array of music IDs. |
| `GET` | `/api/music` | **Authenticated.** List up to three music records, including artist details. |
| `GET` | `/api/music/albums` | **Authenticated.** List albums with artist details. |
| `GET` | `/api/music/albums/:albumId` | **Authenticated.** Fetch an album, its artist, and its music. |
| `DELETE` | `/api/music/delete-music/:musicId` | **Artist.** Delete a music record by ID. |
| `DELETE` | `/api/music/delete-album/:albumId` | **Artist.** Delete an album by ID. |

## Contributing

Contributions are welcome. To contribute:

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Open a pull request.

## License and Usage

This project is licensed under the **ISC License**. Use and redistribution
must comply with the ISC License. See the `license` field in `package.json`.