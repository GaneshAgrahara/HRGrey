# GreyHR Attendance Automation Bot Framework

## Overview

This project is designed to automate the daily attendance process in the GreyHR Employee Self-Service (ESS) portal using Playwright with TypeScript.

Unlike a traditional automation testing framework, this project functions as an automation bot (RPA-style). It is intended to run automatically through Jenkins on an AWS server.

The automation performs only the happy path:

- Launch Browser
- Login to GreyHR
- Click **Sign In** (Morning)
- OR Click **Sign Out** (Evening)
- Close Browser

No negative scenarios, validations, or regression tests are included.

---

# Technology Stack

| Technology | Purpose |
|------------|---------|
| Playwright | Browser Automation |
| TypeScript | Programming Language |
| Node.js | Runtime |
| Jenkins | Job Scheduler |
| AWS EC2 | Hosting |
| Winston | Logging |
| Git | Version Control |

---

# Project Structure

```
GreyHR-Attendance-Bot/
│
├── Base/
│   ├── BasePage.ts
│   └── BrowserFactory.ts
│
├── Pages/
│   ├── HomePage.ts

│
├── BaseMethods/
│   └── BaseMethods.ts
│
├── Utilities/
│   ├── Config.ts
│   ├── JsonReader.ts
│   ├── Logger.ts
│   ├── WaitHelper.ts
│   ├── Screenshot.ts
│   └── Constants.ts
│
├── Data/
│   └── Credentials.json
│
├── Jobs/
│   └── Attendance.ts
│
├── Logs/
│
├── Screenshots/
│
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

# Folder Description

## Base

Contains browser initialization and common Playwright setup.

### Files

- BrowserFactory.ts
- BasePage.ts

Responsibilities:

- Launch Browser
- Create Browser Context
- Create Page Instance
- Close Browser

---

## Pages

Contains Page Object Model (POM) classes.

### HomePage.ts

Responsible for:

- Login
- Logout
- Wait for Home Page

Methods

```
login()

logout()

waitForHomePage()

```
clickSignIn()

clickSignOut()

getAttendanceStatus()
```

---



## BaseMethods

Contains reusable Playwright actions.

Examples

```
click()

fill()

clear()

hover()

doubleClick()

rightClick()

scrollIntoView()

waitForVisible()

waitForEnabled()

takeScreenshot()

getText()

isVisible()

isEnabled()
```

All page classes should use these reusable methods instead of directly calling Playwright APIs.

---

## Utilities

Contains helper classes.

### Config.ts

Application configuration.

Example

```
Base URL

Browser

Timeout

Headless Mode
```

---

### JsonReader.ts

Reads data from JSON files.

---

### Logger.ts

Responsible for

- Info Logs
- Warning Logs
- Error Logs
- Debug Logs

Output

```
Logs/execution.log
```

---

### WaitHelper.ts

Reusable explicit waits.

Examples

```
waitForLoadState()

waitForVisible()

waitForURL()

waitForTimeout()
```

---

### Screenshot.ts

Captures screenshots on failures.

Output Folder

```
Screenshots/
```

---

## Data

Stores test data.

Example

Credentials.json

```json
{
    "username":"employee@company.com",
    "password":"password123"
}
```

> **Recommendation:** For production, store credentials in Jenkins environment variables or AWS Secrets Manager instead of committing them to source control.

---

## Jobs

Contains executable automation scripts.

### Attendance.ts

This is the entry point of the application.

Jenkins executes this file.

Example

Morning

```
Login

↓

Click Sign In

↓

Logout

↓

Close Browser
```

Evening

```
Login

↓

Click Sign Out

↓

Logout

↓

Close Browser
```

---

# Framework Flow

```
Jenkins Scheduler
        │
        ▼
Attendance.ts
        │
        ▼
BrowserFactory
        │
        ▼
HomePage.login()
        │
        ▼
AttendancePage
        │
        ▼
HomePage.logout()
        │
        ▼
Browser Close
```

---

# Happy Path Execution

## Morning Flow

```
Open Browser

↓

Navigate to GreyHR

↓

Login

↓

Open Attendance

↓

Click Sign In

↓

Logout

↓

Close Browser
```

---

## Evening Flow

```
Open Browser

↓

Navigate to GreyHR

↓

Login

↓

Open Attendance

↓

Click Sign Out

↓

Logout

↓

Close Browser
```

---

# Logging

Example

```
08:55:01 Browser Started

08:55:05 Login Successful

08:55:10 Attendance Page Loaded

08:55:14 Sign In Button Clicked

08:55:18 Logout Successful

08:55:20 Browser Closed
```

If an error occurs

```
ERROR

Unable to locate Sign In button

Screenshot Captured

Browser Closed
```

---

# Jenkins Configuration

Morning Job

```
npm install

npx playwright install

npx ts-node Jobs/Attendance.ts signin
```

Evening Job

```
npm install

npx playwright install

npx ts-node Jobs/Attendance.ts signout
```

Configure Jenkins to schedule:

- Morning → Sign In
- Evening → Sign Out

---

# Best Practices

- Follow the Page Object Model (POM).
- Keep Playwright API calls inside BaseMethods.
- Store credentials securely using environment variables or AWS Secrets Manager.
- Use logging for every major step.
- Capture screenshots on failures.
- Keep the automation focused on the happy path.
- Use one executable script (`Attendance.ts`) with an action parameter (`signin` or `signout`) instead of maintaining separate scripts.

---

# Future Enhancements

- Email notifications on failures.
- Microsoft Teams or Slack notifications.
- Retry mechanism for transient failures.
- Headless execution on AWS.
- Docker support.
- Jenkins pipeline integration.
- Allure reporting (optional).
- AWS CloudWatch log integration.