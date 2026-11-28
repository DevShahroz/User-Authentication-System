# User Authentication System (Angular)

The **Angular** frontend for a complete signup / login flow, connected to a NestJS + JWT API.

Backend: [User-Authentication-Server](https://github.com/DevShahroz/User-Authentication-Server) (NestJS, TypeORM, JWT)

## Features

- Signup and login pages with form validation
- Auth service that calls the API and stores the JWT
- Route protection so only logged-in users reach private pages
- Clean separation between pages and services

## Tech stack

- Angular (standalone components) + TypeScript
- Angular Router and HttpClient
- JWT-based authentication

## Structure

```
src/app
├── pages      # signup, login and protected pages
└── services   # auth / API services
```

## Running locally

```bash
npm install
ng serve   # http://localhost:4200
```

Start the backend first so the login and signup requests have an API to talk to.

---

Built by **Muhammad Shahroz Amir**, Full-Stack Developer (Angular & NestJS) · [LinkedIn](https://www.linkedin.com/in/m-shahroz-amir)
