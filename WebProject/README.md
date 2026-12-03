# WebProject – Junior Final Assessment 2026

## Project Overview

This project is a web automation testing framework developed for the Junior Final Assessment 2026.

It uses Cucumber, TypeScript and Playwright to automate and test the Ndosi Simplified Automation web application.

The project covers user login, user registration and user administration.

## Technologies Used

- TypeScript
- Playwright
- Cucumber
- Node.js
- npm

## Application Under Test

https://ndosisimplifiedautomation.vercel.app/

## Project Structure

```text
WebProject/
│
├── pages/                 # Page Object Model classes
├── steps/                 # Cucumber step definitions
├── resources/
│   └── features/          # Cucumber feature files
├── runner/                # Cucumber configuration
├── utils/                 # Shared utilities and browser setup
├── package.json           # Project dependencies and scripts
├── package-lock.json      # Dependency lock file
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Prerequisites

Install the following before running the project:

- Node.js
- npm
- Google Chrome or Microsoft Edge

## Installation

1. Open a terminal in the WebProject folder.
2. Install the project dependencies:

```bash
npm install
```

## Running the Tests

Run the Cucumber test scenarios using:

```bash
npm test
```

## Automated Test Scenarios

The framework includes automated scenarios for:

1. User login.
2. Registering a new user and verifying the user in the Admin Panel.
3. Activating the newly registered user.

## Test Framework Design

The project follows the Page Object Model (POM) approach to keep page interactions separate from test steps.

Cucumber feature files describe the test scenarios in Gherkin syntax, while step definitions connect the scenarios to Playwright browser actions.

## Test Results

The automated test execution is performed using the npm test command.

