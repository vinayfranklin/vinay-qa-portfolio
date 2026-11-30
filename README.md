# Vinay Franklin Chauhan — Live QA Portfolio

## Repository setup for your GitHub account
- GitHub owner: `vinayfranklin`
- Recommended repository: `vinay-qa-portfolio`
- GitHub Pages URL: https://vinayfranklin.github.io/vinay-qa-portfolio/
- Live dashboard URL: https://vinayfranklin.github.io/vinay-qa-portfolio/dashboard.html

## What is included
- Portfolio homepage and four framework showcase pages.
- `dashboard.html`: reads real GitHub Actions workflow runs from the public repository `vinayfranklin/vinay-qa-portfolio` by default.
- A small local demo application under `site/`.
- Test projects for Playwright/TypeScript, Cypress, Selenium + Cucumber/Java, and Selenium + NUnit/C#.
- Four GitHub Actions workflows under `.github/workflows/`.

## Publish and activate
1. Sign in to GitHub as `vinayfranklin` and create a **public** repository named `vinay-qa-portfolio`. Do not add a README, licence, or .gitignore during creation (the project already contains files).
2. Upload the complete contents of this ZIP to the repository root. Make sure the hidden `.github` folder and its workflow files are included.
3. Commit the files to the `main` branch. GitHub Actions should start the four test workflows automatically.
4. Open the repository's **Actions** tab. Check each workflow run and its uploaded artifacts. The first execution may take several minutes.
5. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Once GitHub Pages finishes publishing, open the dashboard URL above. The dashboard is preconfigured for this repository; it also supports `?owner=vinayfranklin&repo=vinay-qa-portfolio`.

## Run locally (optional)
- Homepage: open `index.html` in a browser.
- Demo app: `python3 -m http.server 4173 --directory site`, then visit `http://127.0.0.1:4173`.
- Playwright/Cypress: run `npm install`, then `npx playwright install --with-deps chromium` for Playwright; use `npm run test:playwright` or `npm run test:cypress`. Start the demo server first for Cypress.
- Java: `mvn -f tests/selenium-cucumber/pom.xml test` (requires Java 17+, Maven, and the demo server).
- .NET: `dotnet test tests/dotnet-selenium/dotnet-selenium.csproj` (requires .NET 8 and the demo server).

## Important
- The dashboard reads actual workflow-run status from GitHub's public REST API; it does not fabricate test results.
- The CI workflows run framework tests against a small local demo login app. The older `demos/*.html` pages are illustrative simulated showcases, not live framework execution.
- This is a starter CI portfolio, not a production test framework. Review the Actions logs and test outputs before sharing it with recruiters.
- Verify contact information, career dates, client/project disclosure permissions, and achievement metrics before publishing. Your GitHub login email is not needed in this public website.
