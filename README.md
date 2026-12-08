# Course Management API

A simple Express and MongoDB API. Courses are stored in the `CourseDB` database.

## Run

1. Run `npm install`.
2. Copy `.env.example` to `.env` and set `MONGODB_URI` if needed.
3. Start MongoDB, then run `npm start` (or `npm run dev` for automatic restarts).

The server uses port `3000` by default. Set `PORT` to change it.

## Endpoints

- `POST /api/courses` creates a course. Send JSON such as:

  ```json
  { "title": "Node.js Basics", "duration": 4, "instructor": "Amina" }
  ```

- `GET /api/courses` returns all courses as JSON.

The `title` and `instructor` fields are strings; `duration` is a number.
