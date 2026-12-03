# API Project - Final Assessment 2026

## Project Overview
API Automation using Java, Maven, Rest-Assured and TestNG.

This project automates API testing for the Ndosi Automation application.

## Technologies Used
- Java 21
- Maven
- Rest-Assured
- TestNG
- IntelliJ IDEA

## Automated Test Scenarios

### User Registration and Management
The automated test performs the following steps:

1. Register a new user using the API.
2. Verify that registration is successful.
3. Log in as an administrator.
4. Approve the newly registered user.
5. Change the user's role to Admin.
6. Log in using the newly registered user's credentials.
7. Verify the user's role and approval status.

## Test Execution
Run the tests using Maven:

```bash
mvn test
```

## Test Results
The user registration and management test completed successfully.

- Total tests: 1
- Passed: 1
- Failed: 0
- Skipped: 0