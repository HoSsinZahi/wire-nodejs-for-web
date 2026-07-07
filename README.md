# wire-nodejs-for-web

Professional Node.js starter built with Express.js for the Jile School challenge.

## Project Overview

This project provides a clean, production-friendly Express.js foundation using CommonJS modules, separated routes/controllers, and centralized middleware for logging and error handling.

## Installation

```bash
npm install
```

## Run the app

```bash
npm start
```

The server starts on `http://localhost:3000` by default.

## Folder Structure

```text
wire-nodejs-for-web/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── routes/
│   │   ├── pageRoutes.js
│   │   └── apiRoutes.js
│   ├── controllers/
│   │   ├── pageController.js
│   │   └── apiController.js
│   └── middleware/
│       ├── logger.js
│       ├── notFound.js
│       └── errorHandler.js
├── package.json
├── README.md
├── LICENSE
└── .gitignore
```

## Available Routes

### `GET /`

Returns a welcome message.

### `GET /about`

Returns project information.

### `GET /api/status`

Returns the API status payload:

```json
{
  "status": "online",
  "framework": "Express",
  "language": "Node.js"
}
```

### `GET /api/lessons`

Returns an array of beginner web lessons.

## Technologies Used

- Node.js
- Express.js
- CommonJS modules
- Helmet
- CORS
- Compression
- Native console logging middleware

## Future Improvements

- Add input validation with a schema library.
- Add automated tests with Jest and Supertest.
- Add environment-based configuration.
- Add request ID tracing and structured logging.
- Add Docker support for easier deployment.

## License

MIT
