## My First API Test Automation with Playwright

## About the Project

This project is a personal practice repository for learning API test automation using Playwright. It uses JSON Server as a mock REST API served from a local Docker environment managed by DDEV, requiring no backend or database setup.

The test suite covers a realistic set of API scenarios across full CRUD operations — creating, reading, updating, and deleting product records — as well as filtering by category. Each test case is written to be simple and readable, making it a useful reference for anyone getting started with API testing in Playwright.

## Test Case Overview

| # | Test Case Description | Method | Concept | Expected Outcome |
| --- | --- | --- | --- | --- |
| TC01 | Retrieve all products | GET | Basic list + status check | Returns a list of all products successfully |
| TC02 | Retrieve a single product by ID | GET | Single resource + shape validation | Returns the correct product details for the given ID |
| TC03 | Retrieve a product that does not exist | GET | Error handling | Returns a not found error |
| TC04 | Add a new product | POST | Create a resource | New product is created and saved with a generated ID |
| TC05 | Update all details of an existing product | PUT | Full update | Product reflects the completely new set of details |
| TC06 | Update only the stock of a product | PATCH | Partial update | Stock value is updated while all other details stay the same |
| TC07 | Remove a product | DELETE | Delete a resource | Product is deleted and can no longer be retrieved |
| TC08 | Retrieve products filtered by category | GET | Query filtering | Returns only products belonging to the specified category |

## Demo Video

A screen recording (demo-api-success.mp4) shows the full test suite passing.

## Test Results

Open playwright-report/index.html to view the HTML test results report.

## Configuration Notes

The playwright.config.js file has been customised with the following:

*   baseURL is set to 'http://localhost:3200'

## Test Environment

This project uses JSON Server as a mock REST API containerised with DDEV, requiring no backend setup. The API runs at http://localhost:3200 and serves a realistic dataset of products, users, posts, comments, orders, and categories.

\> **Note:** db.json is mounted read-only. Any mutations made during a test run (POST/PUT/DELETE) do not persist between restarts, ensuring a clean and predictable state for every run.