# GreyHR Attendance Bot

This project uses Playwright with TypeScript to automate the GreyHR sign-in/sign-out attendance flow.

## Setup

1. Install dependencies:
   npm install
2. Install browsers:
   npx playwright install chromium

## Run

- Sign in flow:
  npx ts-node tests/greyhr.attendance.ts signin
- Sign out flow:
  npx ts-node tests/greyhr.attendance.ts signout

## Configuration

Set these environment variables before running:

- GREYHR_BASE_URL
- GREYHR_USERNAME
- GREYHR_PASSWORD
