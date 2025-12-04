# Blog API

Minimal Node.js + Express blog API with Prisma and PostgreSQL.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Setup environment:
```bash
copy .env.example .env
# Add your Neon PostgreSQL URL to .env
```

3. Run migrations and seed:
```bash
npm run migrate
npm run seed
```

4. Start development server:
```bash
npm run dev
```

## API Documentation

Visit `http://localhost:3000/api-docs` for interactive Swagger documentation.

## Public Endpoints

- `GET /api/posts` - List published posts (paginated)
- `GET /api/posts/:slug` - Get single post by slug
- `GET /api/categories` - List all categories
- `GET /api/categories/:slug/posts` - Get posts by category

## Admin Endpoints

Login first: `POST /api/auth/login` with `{email: "admin@company.com", password: "123456"}`

- `POST /api/posts` - Create new post
- `POST /api/categories` - Create new category
- `POST /tags` - Create new tag

## Default Admin User

- Email: `admin@company.com`
- Password: `123456`

## Tech Stack

- Node.js + Express
- Prisma ORM
- PostgreSQL (Neon)
- JWT with httpOnly cookies
- Swagger documentation