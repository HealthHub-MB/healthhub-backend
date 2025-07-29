document for backend flow ------

## Installation
-- For all the dependencies and de-dependencies we need npm
---- npm init

-- install all the required dependencies
---- npm i express dotenv pg cors nodemon jsonwebtoken bcryptjs morgan

-- since, we need typescript in our application for that we need dev-dependencies
---- npm i typescript @types/node @types/express ts-node @types/jsonwebtoken @types/cors

-- we need to apply class based structure for that we need few more dependencies
---- npm i typeorm typedi class-validator class-transformer

-- to run typescript we need tsconfig file
---- npx tsc --init

## Changes in package.json file
-- Add few scripts
---- "build": "tsc --build",
---- "start": "node ./dist/server.js",
---- "start:dev": "nodemon ./src/server.ts"

Now, if you run "npm run build" it will create dist folder and will generate tsconfig.tsbuildinfo

## Project Structure

```
src/
├── __tests__/           # Test files
├── common/
│   ├── dto/            # Data Transfer Objects
│   └── util/           # Utility functions
├── config/             # Configuration files
├── controllers/        # HTTP request handlers
├── interfaces/         # TypeScript interfaces
├── middleware/         # Express middlewares
├── models/            # Database entities
└── services/          # Business logic layer
```

## Quick Start

### 1. Clone Git Repository

```
git init
git remote add origin <ssh-link>
```

### 2. Environment Variable Setup

```
.env -> database, server, typeORM configurations
```

### 3. Database Connection and Start server
 
```
npm run start:dev
```

### 4. Created models and intrefaces

```
to generate uuid we have used 'gen_random_uuid()'
Run this in Postgres terminal => 
CREATE EXTENSION IF NOT EXISTS pgcrypto;
```