import type * as React from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { getToolBySlug } from "@/lib/tools";
import { ToolLayout } from "@/components/tool-layout";
import { AgeCalculator } from "@/tools/age-calculator";
import { BMICalculator } from "@/tools/bmi-calculator";
import { PercentageCalculator } from "@/tools/percentage-calculator";
import { LoanCalculator } from "@/tools/loan-calculator";
import { QRCodeGenerator } from "@/tools/qr-code-generator";
import { PasswordGenerator } from "@/tools/password-generator";
import { WordCounter } from "@/tools/word-counter";
import { CharacterCounter } from "@/tools/character-counter";
import { TextCaseConverter } from "@/tools/text-case-converter";
import { RandomNamePicker } from "@/tools/random-name-picker";
import { ColorGenerator } from "@/tools/color-generator";
import { UUIDGenerator } from "@/tools/uuid-generator";

const registry: Record<string, {
  Component: () => React.ReactElement;
  instructions: string[];
  faqs: { q: string; a: string }[];
}> = {
  "age-calculator": {
    Component: AgeCalculator,
    instructions: ["Enter your date of birth.", "Optionally pick a target date (defaults to today).", "Read your exact age in years, months and days."],
    faqs: [
      { q: "How is age calculated?", a: "We compute the difference between your birth date and target date in full years, then remaining months and days." },
      { q: "Does it account for leap years?", a: "Yes — calculations use actual calendar dates so leap years are handled correctly." },
    ],
  },
  "bmi-calculator": {
    Component: BMICalculator,
    instructions: ["Choose metric or imperial units.", "Enter your height and weight.", "See your BMI and what it means."],
    faqs: [
      { q: "What is BMI?", a: "Body Mass Index is a screening tool that estimates body fat from height and weight." },
      { q: "Is BMI accurate?", a: "BMI is a rough indicator. It doesn't account for muscle mass or body composition." },
    ],
  },
  "percentage-calculator": {
    Component: PercentageCalculator,
    instructions: ["Pick the calculation you need.", "Enter the numbers.", "The result updates instantly."],
    faqs: [
      { q: "Can I calculate percentage increase?", a: "Yes — use the change/decrease tab to see growth or reduction." },
    ],
  },
  "loan-calculator": {
    Component: LoanCalculator,
    instructions: ["Enter the loan amount.", "Set the interest rate and term.", "Review your monthly payment and total interest."],
    faqs: [
      { q: "What formula is used?", a: "Standard amortization: M = P·r·(1+r)^n / ((1+r)^n − 1)." },
    ],
  },
  "qr-code-generator": {
    Component: QRCodeGenerator,
    instructions: ["Paste any text, URL or contact info.", "Optionally tweak size and colors.", "Download your QR as PNG."],
    faqs: [
      { q: "What can I encode?", a: "URLs, phone numbers, email, WiFi credentials, plain text — anything up to ~2,000 characters." },
    ],
  },
  "password-generator": {
    Component: PasswordGenerator,
    instructions: ["Choose a length.", "Toggle character sets (uppercase, numbers, symbols).", "Copy your strong password."],
    faqs: [
      { q: "Are these passwords secure?", a: "Yes — generated with the browser's crypto.getRandomValues() and never sent anywhere." },
    ],
  },
  "word-counter": {
    Component: WordCounter,
    instructions: ["Paste or type your text.", "See live counts of words, sentences and reading time."],
    faqs: [{ q: "Is there a character limit?", a: "No practical limit — the tool works on huge texts." }],
  },
  "character-counter": {
    Component: CharacterCounter,
    instructions: ["Paste text into the box.", "View character counts with and without spaces."],
    faqs: [{ q: "Does it count emojis?", a: "Yes — emojis and special characters are counted." }],
  },
  "text-case-converter": {
    Component: TextCaseConverter,
    instructions: ["Type or paste text.", "Click the case you want.", "Copy the converted result."],
    faqs: [{ q: "What cases are supported?", a: "UPPERCASE, lowercase, Title Case, Sentence case, camelCase and snake_case." }],
  },
  "random-name-picker": {
    Component: RandomNamePicker,
    instructions: ["Enter names — one per line.", "Click Pick to choose one fairly at random."],
    faqs: [{ q: "Is the pick truly random?", a: "Yes — uses Math.random() backed by the browser's PRNG." }],
  },
  "color-generator": {
    Component: ColorGenerator,
    instructions: ["Click Generate for a new color.", "Copy HEX, RGB or HSL values."],
    faqs: [{ q: "Where are colors generated?", a: "Locally in your browser — no API calls." }],
  },
  "uuid-generator": {
    Component: UUIDGenerator,
    instructions: ["Pick how many UUIDs to generate.", "Click Generate.", "Copy individual values or the whole list."],
    faqs: [{ q: "What UUID version?", a: "Version 4 — random, 128-bit identifiers (RFC 4122)." }],
  },
};

export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => {
    const tool = getToolBySlug(params.slug);
    if (!tool || !registry[params.slug]) throw notFound();
    return { tool };
  },
  head: ({ params, loaderData }) => {
    const tool = loaderData?.tool;
    if (!tool) return { meta: [{ title: "Tool — DailyTools" }] };
    const title = `${tool.title} — Free Online Tool | DailyTools`;
    const desc = `${tool.description} Free, fast and private — runs in your browser.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: `/tools/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/tools/${params.slug}` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: tool.title,
          applicationCategory: "UtilityApplication",
          operatingSystem: "Any",
          description: tool.description,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      }],
    };
  },
  component: ToolPage,
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Tool not found</h1>
      <p className="mt-3 text-muted-foreground">This tool doesn't exist or hasn't been published yet.</p>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
    </div>
  ),
});

function ToolPage() {
  const { slug } = Route.useParams();
  const entry = registry[slug];
  if (!entry) return null;
  const { Component, instructions, faqs } = entry;
  return (
    <ToolLayout slug={slug} instructions={instructions} faqs={faqs}>
      <Component />
    </ToolLayout>
  );
}
