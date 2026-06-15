import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const appSource = readFileSync(new URL("./src/app/App.tsx", import.meta.url), "utf8");
const indexSource = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const logoPath = new URL("./public/matarc-logo.png", import.meta.url);
const productBlock = appSource.match(/const products(?::[^=]+)? = \[([\s\S]*?)\];/)?.[1] ?? "";

test("top navigation uses the MatArc logo image", () => {
  assert.equal(existsSync(logoPath), true);
  assert.match(appSource, /src="\/matarc-logo\.png"/);
  assert.match(appSource, /alt="MatArc"/);
});

test("top navigation gives the logo enough vertical room", () => {
  assert.match(appSource, /<nav className="[^"]*h-24[^"]*"/);
  assert.match(appSource, /aria-label="MatArc home" className="[^"]*h-28[^"]*w-\[28rem\][^"]*"/);
  assert.match(appSource, /className="[^"]*object-contain[^"]*"/);
});

test("hero particle field is denser than the original star field", () => {
  const match = appSource.match(/const COUNT = (\d+);/);
  assert.ok(match, "Particle count should be declared");
  assert.ok(Number(match[1]) >= 220, "Particle count should be at least doubled from 110");
});

test("hero stars and constellation lines are visibly brighter", () => {
  assert.match(appSource, /alpha: Math\.random\(\) \* 0\.58 \+ 0\.14/);
  assert.match(appSource, /\(1 - dist \/ CONNECT_DIST\) \* 0\.16 \* pulse/);
  assert.match(appSource, /\(1 - mdist \/ \(CONNECT_DIST \* 1\.4\)\) \* 0\.34/);
  assert.match(appSource, /className="[^"]*opacity-100[^"]*"/);
});

test("visible brand wording uses MatArc casing", () => {
  const visibleSources = `${appSource}\n${indexSource}`;
  assert.match(visibleSources, /MatArc/);
  assert.doesNotMatch(visibleSources, /MATARC/);
});

test("homepage hero and products copy is concrete and product-focused", () => {
  assert.match(appSource, /Applied AI product studio/);
  assert.match(appSource, /MatArc builds focused platforms for finance teams, accounting firms, voice operations, and sports communities - practical tools with AI where it does real work\./);
  assert.match(appSource, />Platforms<\/p>/);
  assert.match(appSource, /Four focused products, each built around a real workflow\./);
  assert.doesNotMatch(appSource, /AI software company/);
  assert.doesNotMatch(appSource, /Building a family of quiet, exacting AI products for organizations that value clarity over spectacle\./);
  assert.doesNotMatch(appSource, /One parent brand\. Multiple focused systems\. No theatrical AI veneer\./);
});

test("navbar only includes Products, About Us, and Contact Us links in that order", () => {
  assert.match(appSource, /const navItems = \[\s*\{ label: "Products", href: "#products" \},\s*\{ label: "About Us", href: "#about" \},\s*\{ label: "Contact Us", href: "#contact" \},\s*\];/);
  assert.doesNotMatch(appSource, /"Home"|"Company"|"Research"/);
  assert.match(appSource, /id="contact"/);
  assert.doesNotMatch(appSource, />\s*Access\s*</);
});

test("contact section is for MatArc enquiries", () => {
  assert.match(appSource, /const parentCompanyEmail = "contact@matarc\.com";/);
  assert.match(appSource, /const companyEnquiries = \["Partnerships", "Press", "Investors", "Hiring", "General MatArc"\];/);
  assert.match(appSource, /For enquiries/);
  assert.doesNotMatch(appSource, /Parent-company enquiries/);
  assert.match(appSource, /Product-specific support and sales stay with each product team\./);
  assert.match(appSource, /href=\{`mailto:\$\{parentCompanyEmail\}\?subject=MatArc%20company%20enquiry`\}/);
  assert.doesNotMatch(appSource, />\s*Privacy\s*</);
  assert.doesNotMatch(appSource, />\s*Terms\s*</);
  assert.doesNotMatch(appSource, />\s*Careers\s*</);
});

test("products section only shows the requested four products", () => {
  const productNames = [...productBlock.matchAll(/name: "([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(productNames, ["Billeon Flow", "Billeon Bridge", "Orbicall", "Sportark"]);
  assert.doesNotMatch(productBlock, /MatArc Core|Forge|Vector|Atlas|Signal|Field/);
});

test("both Billeon product cards link to the Billeon website", () => {
  assert.match(productBlock, /name: "Billeon Flow"[\s\S]*?href: "https:\/\/www\.billeon\.co\.uk"/);
  assert.match(productBlock, /name: "Billeon Bridge"[\s\S]*?href: "https:\/\/www\.billeon\.co\.uk"/);
  assert.match(appSource, /href={product\.href}/);
  assert.match(appSource, /target="_blank"/);
  assert.match(appSource, /rel="noreferrer"/);
});

test("Sportark product card links to the Sportark website", () => {
  assert.match(productBlock, /name: "Sportark"[\s\S]*?href: "https:\/\/www\.sportark\.com"/);
});

test("Sportark product card describes the sports-only social platform", () => {
  assert.match(productBlock, /name: "Sportark"[\s\S]*?label: "Sports-only social platform"/);
  assert.match(productBlock, /name: "Sportark"[\s\S]*?copy: "A dedicated social network for fans to post match reactions, follow supporters, browse sports conversation, and join moderated communities around live moments\."/);
});

test("Billeon Flow product card describes expense management", () => {
  assert.match(productBlock, /name: "Billeon Flow"[\s\S]*?label: "Expense management"/);
  assert.match(productBlock, /name: "Billeon Flow"[\s\S]*?copy: "An expense management platform for businesses, using AI receipt scanning to capture spend and allocate expenses to the right teams, projects, and budgets\."/);
});

test("Billeon Bridge product card describes accounting firm client workflows", () => {
  assert.match(productBlock, /name: "Billeon Bridge"[\s\S]*?label: "Accounting client bridge"/);
  assert.match(productBlock, /name: "Billeon Bridge"[\s\S]*?copy: "A platform that creates a seamless bridge between accounting firms and their clients for expense capture, document flow, and accounting workflows\."/);
});
