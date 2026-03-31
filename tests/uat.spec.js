import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Elsa Wong Personal Website MVP 1', () => {

  test('Page loads without crashing or console errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', exception => {
      errors.push(exception);
    });
    page.on('console', msg => {
      if (msg.type() === 'error')
        errors.push(msg.text());
    });

    await page.goto('/');
    expect(errors.length).toBe(0);
  });

  test('Main heading contains exactly "Elsa Wong"', async ({ page }) => {
    await page.goto('/');
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Elsa Wong');
  });

  test('About Me section contains "9+ years of experience"', async ({ page }) => {
    await page.goto('/');
    const aboutSection = page.locator('section').filter({ hasText: 'About Me' });
    await expect(aboutSection).toContainText('9+ years of experience');
  });

  test('LinkedIn button checks', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('a', { hasText: "Let's Connect on LinkedIn" });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute('href', 'https://www.linkedin.com/in/elsagwong/');
    await expect(button).toHaveAttribute('target', '_blank');
    const rel = await button.getAttribute('rel');
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
  });

  test('Email button checks', async ({ page }) => {
    await page.goto('/');
    const button = page.locator('a', { hasText: 'Send an Email' });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute('href', 'mailto:elzagwong@gmail.com');
  });

  test('No buttons or interactive elements use rounded-full class', async ({ page }) => {
    await page.goto('/');
    const elements = await page.locator('.rounded-full').count();
    expect(elements).toBe(0);
  });

  test('Page renders correctly at 375px viewport (mobile) without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    const noOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= 375;
    });
    
    expect(noOverflow).toBeTruthy();
  });

  test('WCAG AA contrast ratio requirements', async ({ page }) => {
    await page.goto('/');
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2aa', 'wcag21aa'])
      .analyze();
      
    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

