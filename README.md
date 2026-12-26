# Playwright TypeScript Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Test-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Automation-blue)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-black)
![Jenkins](https://img.shields.io/badge/CI-Jenkins-red)

A scalable UI and API test automation framework built using Playwright and TypeScript. The repository demonstrates Page Object Model, custom fixtures, data-driven testing, authentication management, cross-browser testing, Jenkins/GitHub Actions CI/CD, and Allure reporting.

## Portfolio Summary

| Category | Test Count |
|---|---:|
| UI test cases | 13 |
| API test cases | 8 |
| **Total automated scenarios** | **21** |

The test portfolio covers the complete e-commerce user journey, including product selection, cart operations, checkout, payment, invoice download, and account/API lifecycle validation.

## Tech Stack

- Playwright Test
- TypeScript
- Node.js
- npm
- Page Object Model
- Playwright Fixtures
- Excel test data
- JSON test data
- Playwright HTML Report
- Allure Report
- Git and GitHub
- GitHub Actions
- Jenkins
- dotenv

## Framework Architecture

```text
.github/workflows          GitHub Actions workflow
Fixtures/                  Custom Playwright fixtures
Pages/                     Page Object classes
test-data/                 Excel, JSON and TypeScript test data
tests/
├── UI Tests/              UI automation scenarios
└── APItesting/            API automation scenarios
Utils/                     Excel and CSV utility classes
playwright.config.ts       Browser projects, retries and reporting
Jenkinsfile                Jenkins CI/CD pipeline
package.json               Project commands and dependencies
```

## Framework Design

### Page Object Model

Page Object classes separate locators and page interactions from test logic.

Examples:

- `LoginPage.ts` – Login setup and authentication
- `ProductsPage.ts` – Product search, catalog and cart navigation
- `cartPage.ts` – Cart verification and product removal
- `costSummary.ts` – Cart totals and checkout calculations
- `paymentPage.ts` – Payment form interactions
- `invoicePage.ts` – Confirmation and invoice download

### Custom Fixtures

The shared fixture configuration provides reusable page objects and test cleanup:

- `loginpage`
- `productspage`
- `productdetails`
- `cartpage`
- `costsummarypage`
- `paymentpage`
- `invoicepage`
- `cartCleanup`
- `addProductsToCart`

The cart cleanup fixture ensures that tests start and finish with isolated cart state.

### Authentication Management

Authentication is handled through `auth.setup.ts`.

The setup:

1. Reads test credentials from environment variables.
2. Opens the login page.
3. Performs login.
4. Verifies the logout link.
5. Stores browser authentication state in `.auth/user.json`.
6. Reuses authentication in Chromium and Firefox UI projects.

## UI Test Coverage

| Module | Automated Scenarios |
|---|---|
| Product Selection | Verify product details, add one product, add multiple products and verify quantity |
| Cart | Verify one-product total, multiple-product total, remove product, empty cart and refresh behavior |
| Payment | Valid payment submission and required-field validation |
| Invoice | Invoice download and invoice amount validation |

### UI Scenarios

- `TC:1` – Verify product details
- `TC:2` – Add one product to the cart
- `TC:3` – Add multiple products to the cart
- `TC:4` – Verify product quantity
- `TC:5` – Verify one-product subtotal and total
- `TC:6` – Verify multiple-product total
- `TC:7` – Remove one product from a multi-item cart
- `TC:8` – Verify empty-cart state
- `TC:9` – Verify cart after refresh
- `TC:10` – Submit payment with valid data
- `TC:11` – Submit payment with empty required fields
- `TC:12` – Download the invoice
- `TC:13` – Compare invoice amount with order amount

## API Test Coverage

| API | Automated Scenarios |
|---|---|
| Products | Get all products and search products |
| Brands | Get all brands |
| Login | Valid login, invalid login and missing parameters |
| Account | Create, update, retrieve and delete disposable account |

### API Scenarios

- `API001` – Get all products
- `API003` – Get all brands
- `API004` – Search products with a valid keyword
- `API005` – Search products without the mandatory parameter
- `API006` – Verify login with valid credentials
- `API007` – Verify login with invalid credentials
- `API008` – Verify login with a missing parameter
- `API009` – Create, update, retrieve and delete a disposable account

API assertions validate both HTTP status and application-level `responseCode` values where applicable.

## Test Data Management

Test data is maintained separately from test logic:

- `test-data/productdata.xlsx` – Product names for cart tests
- `test-data/logindata.json` – Valid and invalid login credentials
- `test-data/orderTestData.ts` – Payment and order test data
- Excel and CSV utility classes – Data extraction and transformation
- Environment variables – Base URL and login credentials

Unique disposable email addresses are generated for account lifecycle testing.

## Prerequisites

- Node.js 20 or later
- npm
- Git
- Playwright-supported operating system

## Installation

```powershell
git clone https://github.com/Sarmilaarul/playwright-typescript-automation-framework.git
cd playwright-typescript-automation-framework
npm ci
npx playwright install --with-deps
```

## Local Environment Configuration

Create a `.env` file:

```text
BASE_URL=https://automationexercise.com
TEST_USER_EMAIL=your_test_email
TEST_USER_PASSWORD=your_test_password
```


## Execution Commands

Run the complete suite:

```powershell
npm test
```

Run Chromium UI tests:

```powershell
npm run test:ui-chrome
```

Run Firefox UI tests:

```powershell
npm run test:ui-firefox
```

Run API tests:

```powershell
npm run test:api
```

Run tests with browser visibility:

```powershell
npm run test:headed
```

List discovered tests:

```powershell
npm run test:list
```

Run a specific project:

```powershell
npx playwright test --project="UI Tests"
npx playwright test --project=firefox
npx playwright test --project="API Tests"
```

Run a specific test:

```powershell
npx playwright test "tests/UI Tests/carts.spec.ts" -g "TC:6"
```

## Reporting

The framework generates:

- Playwright HTML report
- Allure report
- Screenshots on failure
- Traces on failure
- Videos on retry
- Console and Jenkins/GitHub Actions logs

Open the Playwright report:

```powershell
npm run report
```

Generate Allure report:

```powershell
npm run allure:generate
```

Open Allure report:

```powershell
npm run allure:open
```

For the correct report, old `allure-results` and `allure-report` folders should be cleaned before generating a new report.

## GitHub Actions Integration

The workflow is located at:

```text
.github/workflows/playwright.yml
```

It executes on:

- Pushes to `main`
- Pull requests to `main`
- Manual `workflow_dispatch`

### GitHub Secrets

Configure under:

**Repository → Settings → Secrets and variables → Actions → Secrets**

- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`

### GitHub Variable

Configure under:

**Repository → Settings → Secrets and variables → Actions → Variables**

- `BASE_URL`

Example:

```text
BASE_URL=https://automationexercise.com
```

### Supported Manual Suites

- `regression`
- `chrome`
- `firefox`
- `api`

### Pipeline Steps

1. Check out the repository.
2. Set up Node.js.
3. Clean previous test results.
4. Run `npm ci`.
5. Install Playwright browsers and system dependencies.
6. Validate test credentials.
7. Execute the selected suite.
8. Generate Allure report data.
9. Upload Playwright and Allure artifacts.

### Viewing GitHub Actions Reports

1. Open the workflow run.
2. Select **Playwright Regression Suite**.
3. Download `playwright-test-results`.
4. Extract the archive.
5. Serve or open the generated reports locally.

The uploaded artifact contains:

- `playwright-report/` - Playwright HTML test report
- `allure-results/` - Raw Allure result files
- `allure-report/` - Generated Allure HTML report
- `test-results/` - Screenshots, traces, videos and failure artifacts

## Jenkins Integration

The Jenkins pipeline:

- Polls GitHub for changes
- Cleans old reports and test results
- Installs Node.js dependencies
- Installs Playwright browsers
- Executes regression, Chrome, Firefox or API suites
- Uses Jenkins credentials for login values
- Archives Playwright and Allure artifacts
- Generates Allure report output

Jenkins credentials:

- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`

## Stability and Synchronization Practices

- Playwright auto-waiting
- Assertion-based synchronization
- Explicit action and navigation timeouts
- Retry configuration
- Controlled worker execution
- Authentication setup and reusable storage state
- Automatic cart cleanup
- Independent UI and API projects
- Separate test data and test logic
- HTTP status validation separated from API response codes

## Challenges and Learnings

### Element Synchronization

Used Playwright locators and visible-state assertions instead of text-only locator behavior.

### Multiple Product Validation

Used Excel data extraction with TypeScript interfaces and loops to add and validate multiple products.

### Dynamic Cart Rows

Scoped locators to product rows using the product name, avoiding interactions with unrelated cart entries.

### Price and Total Conversion

Used string parsing and regular expressions to remove currency symbols and calculate numeric totals.

### Download Handling

Registered the Playwright download event before triggering invoice download and validated the resulting file.

### Native Form Validation

Used `locator.evaluate()` to verify HTML field validity and retrieve native validation messages.

### API Response Validation

Separated transport status from application-level response codes and validated the actual JSON structure.

### CI/CD Cross-Platform Issues

Resolved Linux filename case sensitivity and workflow artifact/report issues while integrating GitHub Actions.

## Test Independence

Tests establish their own required state using fixtures, authentication setup and cart cleanup. The framework does not rely on a previous test passing before another test starts.

Unique test data is used where repeated execution may create duplicate records.

## Framework Screenshots

### Playwright HTML Report

![Playwright HTML report](docs/images/playwright-report.png)

### Allure Report

![Allure report overview](docs/images/allure-report.png)

### GitHub Actions CI/CD

![GitHub Actions successful run](docs/images/github-actions.png)

## Author

**Sarmila Arulmozhiyudaiyar**

- GitHub: https://github.com/Sarmilaarul
- LinkedIn: www.linkedin.com/in/sarmila-arul-ab1948245
