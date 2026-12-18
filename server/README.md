# Blog Application API

A RESTful API for a simple blog application. Users can register, log in, publish posts, and comment on posts. Admins can delete any post.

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

- User registration and login with JWT authentication
- Create, read, update, and delete blog posts
- Anyone can view all posts and a single post
- Authenticated users can comment on posts
- Only the author can update their own post
- The author or an admin can delete a post

## Data Models

### User

| Field      | Type    | Notes                   |
| ---------- | ------- | ----------------------- |
| `username` | String  | Required, unique        |
| `email`    | String  | Required, unique        |
| `password` | String  | Required, stored hashed |
| `isAdmin`  | Boolean | Defaults to `false`     |

### Post

| Field       | Type     | Notes                                      |
| ----------- | -------- | ------------------------------------------ |
| `title`     | String   | Required                                   |
| `content`   | String   | Required                                   |
| `author`    | ObjectId | Reference to the User who created the post |
| `comments`  | Array    | Embedded comments                          |
| `createdAt` | Date     | Set automatically                          |
| `updatedAt` | Date     | Set automatically                          |

### Comment (embedded in Post)

| Field       | Type     | Notes                               |
| ----------- | -------- | ----------------------------------- |
| `user`      | ObjectId | Reference to the User who commented |
| `comment`   | String   | Required                            |
| `createdAt` | Date     | Set automatically                   |

## API Endpoints

### Users

| Method | Endpoint          | Access        |
| ------ | ----------------- | ------------- |
| POST   | `/users/register` | Public        |
| POST   | `/users/login`    | Public        |
| GET    | `/users/profile`  | Authenticated |

### Posts

| Method | Endpoint                  | Access          |
| ------ | ------------------------- | --------------- |
| POST   | `/posts`                  | Authenticated   |
| GET    | `/posts`                  | Public          |
| GET    | `/posts/:postId`          | Public          |
| PATCH  | `/posts/:postId`          | Author only     |
| DELETE | `/posts/:postId`          | Author or admin |
| POST   | `/posts/:postId/comments` | Authenticated   |
