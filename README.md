# MyFlix – Movie Streaming Web Application

MyFlix is a Netflix-inspired movie streaming web application developed using React.js, Node.js, Express.js, and MongoDB Atlas. It allows users to register, log in, browse movies, search for movies, and watch trailers.

## Features

- User registration and login
- JWT-based authentication
- Browse movies and TV series
- Search movies by title
- Movie posters and descriptions
- Watch movie trailers
- MongoDB Atlas database integration
- Admin panel

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| SCSS / CSS | Styling |
| Git & GitHub | Version control |
| AWS EC2 | Application hosting |
| Nginx | Web server / reverse proxy |
| PM2 | Process management |
| Cloudflare Tunnel | Public access |

## Project Structure

```text
MyFlix/
├── admin/                 # Admin application
├── client/                # React frontend
│   ├── public/
│   └── src/
├── models/                # MongoDB schemas
│   ├── User.js
│   ├── Movie.js
│   └── List.js
├── routes/                # Backend REST APIs
│   ├── auth.js
│   ├── users.js
│   ├── movies.js
│   └── lists.js
├── scripts/               # Database maintenance scripts
├── index.js               # Backend entry point
├── verifyToken.js         # JWT authentication middleware
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MyFlix
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Install frontend dependencies

```bash
cd client
npm install
cd ..
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
MONGO_URL=your_mongodb_connection_string
SECRET_KEY=your_secret_key
```

Never upload your actual `.env` file to GitHub.

### 5. Start the backend

```bash
npm start
```

### 6. Start the frontend in development mode

Open another terminal:

```bash
cd client
npm start
```

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/movies` | Get movies |
| GET | `/api/movies/:id` | Get movie by ID |
| GET | `/api/movies/search` | Search movies |
| GET | `/api/lists` | Get movie lists |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## Deployment

MyFlix was deployed on AWS EC2 Ubuntu using:

- AWS EC2 for hosting
- Nginx for web server configuration
- PM2 for Node.js process management
- MongoDB Atlas for cloud database
- Cloudflare Tunnel for public access

## Future Improvements

- Personal Watchlist
- User profile management
- Movie categories and filters
- Improved admin dashboard

## Author

**Yogeshwari Sawant**

MCA Graduate | Aspiring Cloud & DevOps Engineer
