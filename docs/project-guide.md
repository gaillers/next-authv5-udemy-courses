# Project Guide

## Main Idea

Project is split into simple layers:

- `app` contains routes and layouts.
- `features` contains page-specific UI and server actions.
- `lib` contains reusable auth, security, email, env, and validation logic.
- `db` contains Drizzle schema and database queries.
- `components/ui` contains reusable UI primitives.
- `hooks` contains reusable client hooks.

## Auth Flow

1. User submits login form.
2. `features/auth/actions/login.ts` validates form data.
3. `lib/auth/auth-service.ts` checks email, password, and 2FA code if enabled.
4. If password is valid but 2FA code is missing, login form shows the 2FA step.
5. If everything is valid, Auth.js creates a JWT session.

## Password Reset Flow

1. User submits email on `/reset-password`.
2. `features/auth/actions/reset-password.ts` creates a reset token.
3. Only the hash of the token is stored in DB.
4. Real token goes into the reset link.
5. `/update-password` checks the token hash and updates password.
6. User sessions are invalidated by increasing `sessionVersion`.

## 2FA Flow

1. User starts 2FA setup from `/my-account`.
2. Server creates a pending secret.
3. Pending secret is encrypted and stored in DB.
4. User scans QR code in Google Authenticator.
5. User enters OTP code.
6. If code is valid, pending secret becomes active secret.

## Files

### Root

- `auth.ts`: Auth.js config. Defines credentials login, JWT session, session invalidation.
- `proxy.ts`: Exports Auth.js proxy so routes can use auth middleware.
- `package.json`: scripts and dependencies.

### app

- `app/layout.tsx`: Root HTML layout, fonts, global body wrapper.
- `app/page.tsx`: Home page. Shows login/register or account link based on session.
- `app/(auth)/layout.tsx`: Layout group for public auth pages.
- `app/(auth)/login/page.tsx`: Login route.
- `app/(auth)/register/page.tsx`: Register route.
- `app/(auth)/reset-password/page.tsx`: Reset password request route.
- `app/(auth)/update-password/page.tsx`: New password route with token from search params.
- `app/(protected)/layout.tsx`: Protected layout. Redirects unauthenticated users to login.
- `app/(protected)/my-account/page.tsx`: Account page. Loads account data from DB.
- `app/(protected)/change-password/page.tsx`: Change password page for logged-in users.
- `app/api/auth/[...nextauth]/route.ts`: Auth.js route handlers.

### db

- `db/client.ts`: Creates Drizzle DB client from `NEON_DATABASE_URL`.
- `db/schema.ts`: Defines `users` and `password_reset_tokens` tables.
- `db/queries/users.ts`: User DB queries. Keeps SQL out of UI/actions.
- `db/queries/password-reset-tokens.ts`: Reset token DB queries.

### features/account

- `features/account/components/account-card.tsx`: Account card with email and 2FA block.

### features/auth/actions

- `change-password.ts`: Server action for logged-in password change.
- `login.ts`: Server action for login form. Handles rate limit and 2FA step result.
- `logout.ts`: Server action for logout.
- `register.ts`: Server action for registration.
- `reset-password.ts`: Server action for creating reset password token and sending email.
- `update-password.ts`: Server action for setting a new password from reset token.

### features/auth/components

- `auth-form.tsx`: Reusable form card for auth pages.
- `login-form.tsx`: Login form. Switches to 2FA step when needed.
- `login-two-factor-step.tsx`: OTP input screen for login.
- `register-form.tsx`: Register form.
- `reset-password-form.tsx`: Reset email form and success state.
- `update-password-form.tsx`: New password form and success state.
- `change-password-form.tsx`: Logged-in password change form.

### features/auth/config

- `auth-form-fields.ts`: Field configs for shared `AuthForm`.

### features/two-factor-auth/actions

- `two-factor-auth.ts`: Server actions for generating, activating, and disabling 2FA.

### features/two-factor-auth/components

- `two-factor-auth-form.tsx`: Main 2FA UI state switcher.
- `two-factor-status.tsx`: Shows enabled/disabled text.
- `two-factor-qr-step.tsx`: Shows QR code for authenticator app.
- `two-factor-otp-step.tsx`: OTP confirmation step.

### features/two-factor-auth/hooks

- `use-two-factor-auth-setup.ts`: Client state for 2FA setup steps.

### lib/auth

- `auth-errors.ts`: Shared auth error messages.
- `auth-service.ts`: Core auth business logic: register, change password, validate login.
- `password.ts`: Password hashing and verification.
- `types.ts`: Result types for auth service.

### lib/security

- `encryption.ts`: Encrypts and decrypts secrets stored in DB.
- `password-reset-token.ts`: Creates and hashes reset tokens.
- `rate-limit.ts`: Small in-memory rate limiter for course/demo.
- `two-factor-auth.ts`: Creates OTP setup URL and verifies OTP code.

### lib/email

- `mailer.ts`: Nodemailer SMTP setup and reset email sending.
- `mask-email.ts`: Masks email in reset success UI.
- `templates/password-reset-email.ts`: Text and HTML reset email templates.

### lib/validation

- `auth.ts`: Zod schemas for auth forms.
- `auth-action.ts`: Result types returned by server actions.

### Other lib

- `env.ts`: Reads required environment variables in one place.
- `utils.ts`: `cn` helper for Tailwind classes.

### hooks

- `use-toast.ts`: Local toast state helper.
- `use-otp-input.ts`: OTP input behavior: digits, paste, focus movement.

### components/ui

- `button.tsx`: Button primitive.
- `card.tsx`: Card primitives.
- `form.tsx`: Form primitives.
- `input.tsx`: Input primitive.
- `input-otp.tsx`: OTP input UI.
- `label.tsx`: Label primitive.
- `toast.tsx`: Toast UI.

### scripts

- `encrypt-existing-two-factor-secrets.ts`: One-time script to encrypt old plain 2FA secrets.

## What Was Simplified

- Removed tiny separate `types.ts` files for hooks, email, rate-limit, and 2FA.
- Removed unused account placeholder component.
- Kept feature folders because they make auth/account/2FA boundaries clear.
- Kept `auth-service.ts` because it avoids duplicating password and 2FA checks.
- Kept DB query files because UI should not contain database code.

## How To Explain The Architecture

Use this sentence:

The UI calls server actions, server actions validate input, services contain business rules, queries talk to the database, and `lib/security` contains reusable security helpers.

## What Is Still Advanced

- Encrypted 2FA secret.
- Hashed reset token.
- Session invalidation with `sessionVersion`.
- Rate limit.

These are security features. They are not required for a very basic course app, but they are good to explain.
