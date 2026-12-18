# Panel & Ink

A Vue frontend for a simple blog application for manga readers. Users can register, log in, publish posts, and comment on posts. Admins can delete any post.

## Credentials

### Admin User

| Field    | Value          |
| -------- | -------------- |
| Email    | admin@mail.com |
| Password | admin1234      |

### Normal User

| Field    | Value            |
| -------- | ---------------- |
| Email    | johnDoe@mail.com |
| Password | john1234         |

## Features

- User registration and login
- Browse all posts, newest first
- Read a single post with its comments
- Create a post (logged-in users)
- Edit a post (author only)
- Delete a post (author or admin)
- Comment on posts (logged-in users)

## Pages

| Page         | Path                  | Access                 |
| ------------ | --------------------- | ---------------------- |
| Home         | `/`                   | Public                 |
| Post Details | `/posts/:postId`      | Public                 |
| Login        | `/login`              | Guests only            |
| Register     | `/register`           | Guests only            |
| New Post     | `/posts/new`          | Logged in              |
| Edit Post    | `/posts/:postId/edit` | Logged in, author only |
| Not Found    | any unknown path      | Public                 |
