# Panel & Ink — MEVN Blog Application

A full-stack blog application for manga readers built with the **MEVN stack** (MongoDB, Express, Vue 3, Node.js). Users can register, publish posts, comment, and manage their content with role-based access control.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Database** | MongoDB (Mongoose ODM) |
| **Backend** | Express 5, JWT Authentication, bcrypt |
| **Frontend** | Vue 3, Pinia, Vue Router, Vite |
| **Styling** | Bootstrap 5, Bootswatch (Litera theme), Bootstrap Icons |
| **HTTP Client** | Axios with interceptors |

---

## Features

- **Authentication**: Register, login, JWT-based sessions with auto-refresh on load
- **Posts**: Create, read, update, delete (author only); admin can delete any post
- **Comments**: Authenticated users can comment on any post
- **Authorization**: Ownership checks on edit/delete; admin privileges
- **Responsive UI**: Mobile-first Bootstrap 5 with clean Litera theme
- **Error Handling**: Centralized API error handling with user-friendly toasts

---

## Project Structure

```
Blog Application/
├── client/                 # Vue 3 + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route-level page components
│   │   ├── router/         # Vue Router configuration
│   │   ├── stores/         # Pinia state management
│   │   ├── utils/          # Helper functions
│   │   ├── api.js          # Axios instance with interceptors
│   │   ├── App.vue         # Root component
│   │   └── main.js         # App entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── server/                 # Express + Mongoose backend
    ├── controllers/        # Request handlers
    ├── middleware/         # Auth & error handling
    ├── models/             # Mongoose schemas
    ├── routes/             # API route definitions
    ├── index.js            # App entry point
    └── package.json
```

---

## Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** connection string (local or Atlas)

---

## Setup & Installation

### 1. Clone and install dependencies

```bash
# Server
cd server
npm install

# Client (in a new terminal)
cd ../client
npm install
```

### 2. Configure environment variables

**Server** (`server/.env`):
```env
PORT=4000
MONGODB_STRING=mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/<dbname>
JWT_SECRET_KEY=your-super-secret-key-change-in-production
```

**Client** (`client/.env`):
```env
VITE_BLOG_APPLICATION_API=http://localhost:4000
```

> **Note**: The server `.env` includes a default MongoDB Atlas URI for testing. Replace with your own for persistence.

---

## Running the Project

### Development (both terminals)

```bash
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client
cd client
npm run dev
```

- Server runs at `http://localhost:4000`
- Client runs at `http://localhost:5173` (Vite default)

### Production Build

```bash
# Build client
cd client
npm run build

# Start server (serves built client if configured)
cd ../server
npm start
```

---

## API Endpoints

### Users
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/users/register` | Public | Register new account |
| POST | `/users/login` | Public | Login, returns JWT |
| GET | `/users/profile` | Authenticated | Get current user profile |

### Posts
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/posts` | Authenticated | Create a post |
| GET | `/posts` | Public | List all posts (newest first) |
| GET | `/posts/:postId` | Public | Get post with comments |
| PATCH | `/posts/:postId` | Author only | Update a post |
| DELETE | `/posts/:postId` | Author or admin | Delete a post |
| POST | `/posts/:postId/comments` | Authenticated | Add a comment |

---

## Pages & Routes

| Page | Path | Access |
|------|------|--------|
| Home | `/` | Public |
| Post Details | `/posts/:postId` | Public |
| Login | `/login` | Guests only |
| Register | `/register` | Guests only |
| New Post | `/posts/new` | Logged in |
| Edit Post | `/posts/:postId/edit` | Author only |
| Not Found | `*` | Public |

---

## Data Models

### User
```js
{
  username: String,     // required, unique
  email: String,        // required, unique, validated
  password: String,     // required, hashed, select: false
  isAdmin: Boolean,     // default: false
  createdAt: Date,      // auto
  updatedAt: Date       // auto
}
```

### Post
```js
{
  title: String,        // required
  content: String,      // required
  author: ObjectId,     // ref: User, required
  comments: [Comment],  // embedded
  createdAt: Date,      // auto
  updatedAt: Date       // auto
}
```

### Comment (embedded)
```js
{
  user: ObjectId,       // ref: User, required
  comment: String,      // required
  createdAt: Date       // auto
}
```

---

## Key Implementation Details

- **Passwords**: Hashed with bcrypt (10 rounds)
- **JWT**: 1-day expiry, stored in localStorage, sent via Authorization header
- **Auth Guard**: Vue Router `beforeEach` with `meta.requiresAuth` / `meta.guestOnly`
- **Axios Interceptors**: Auto-attach token, auto-logout on 401
- **Error Handling**: Express middleware maps Mongoose errors to HTTP codes
- **Sticky Footer**: Flexbox layout in `#app` pushes footer to bottom

---

## License

MIT — feel free to use for learning or as a starter template.