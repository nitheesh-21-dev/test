# Login App

Angular 19 application with a login page, demo authentication, and a guarded home dashboard.

## Demo credentials

- Email: `admin@example.com`
- Password: `password123`

## Development server

```bash
npm start
```

Open `http://localhost:4200/`. The app loads the login page first. After a successful sign-in you are redirected to `/home`.

## Build and test

```bash
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```
