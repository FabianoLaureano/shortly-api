# Shortly API

Shortly is a URL shortener API that allows users to create and manage short links.

## Features

- User authentication (signup and login)
- Create custom short links
- Redirect short links to their original destinations
- Track the number of visits for each link
- View a list of all your created links

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **ORM:** Drizzle ORM
- **Authentication:** JSON Web Tokens (JWT)
- **Validation:** Zod
- **Language:** TypeScript
- **Linting:** ESLint
- **Formatting:** Prettier

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/FabianoLaureano/shortly-api
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Enter your database credentials in a `.env` file
   ```
   DATABASE_URL=your_database_url
   ```

### Running the Application

```sh
npm run dev
```

### Database Migration

To generate a new migration based on your schema changes:

```sh
npm run db:generate
```

To apply the migrations to your database:

```sh
npm run db:migrate
```

To open Drizzle Studio, a GUI for your database:

```sh
npm run db:studio
```
