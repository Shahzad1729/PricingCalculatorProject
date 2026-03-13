import { test, expect } from '@playwright/test';
import { scrollToElement } from '../utils/helpers';

test.describe('Page Content Verification @sanity', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/uk/pricing')
  })

  test('Verify Navigation Bar content @debug', async ({ page }) => {

    await page.goto('https://www.wahed.com/uk/pricing');

    await expect(page.locator("img.navbar2_logo.medium-size:visible")).toBeVisible();
    await expect(page.getByRole('link', { name: 'Pricing' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Savings' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Investing' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Private' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ventures' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Ventures' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Who are we?' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'ETF' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Learn' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'globe icon International' })).toBeVisible();
    await expect(page.locator('header').getByText('Our halal investments are')).toBeVisible();
    await expect(page.locator('header').getByRole('link', { name: 'Get the App' })).toBeVisible();

    await page.locator("//div[@id='w-dropdown-toggle-2']//div[contains(text(),'International')]").hover();
    await expect(page.locator("//nav[@id='w-dropdown-list-2']//div[contains(text(),'United Kingdom')]")).toBeVisible();
  });


  test('Verify Transparent Pricing Calculator', async ({ page }) => {

    await page.goto('https://www.wahed.com/uk/pricing');

    await scrollToElement(page.locator("section[class='section-pricing'] h2[class='heading-xxlarge']"));

    await expect(page.locator("section[class='section-pricing'] h2[class='heading-xxlarge']")).toHaveText('Just one, clear, annual fee');
    await scrollToElement(page.getByText("Portfolio rebalancing"));
    await expect(page.getByText("Unlimited deposits & withdrawals")).toBeVisible();
    await expect(page.getByText("Free portfolio recommendation")).toBeVisible();
    await expect(page.getByText("Starting deposit")).toBeVisible();
    await expect(page.getByText("What will I be charged?")).toBeVisible();
    await expect(page.getByText("Portfolio rebalancing")).toBeVisible();
    await expect(page.locator("h4:has-text('0.99%')")).toBeVisible();
    await expect(page.locator("//h4[normalize-space()='0.49%']")).toBeVisible();
    await expect(page.locator(":text('up to $250,000*')")).toBeVisible();
    await expect(page.locator(":text('$250,000 +')")).toBeVisible();
    await expect(page.getByText("* There is no fee for portfolios below $100")).toBeVisible();
    await expect(page.locator(":text-is('Reliable client support')")).toBeVisible();
  });

  test('Verify Faq section', async ({ page }) => {

    await page.goto('https://www.wahed.com/uk/pricing');

    await scrollToElement(page.locator("p:has-text('No, you will never be charged for an account with a $0 balance.')"));
    await expect(page.locator("p:has-text('No, you will never be charged for an account with a $0 balance.')")).toHaveText('No, you will never be charged for an account with a $0 balance.');

    await expect(page.locator("//div[@class='container-small']//div[@class='text-size-medium text-weight-bold'][normalize-space()='Are there fees for deposits or withdrawals?']")).toBeVisible();
    await expect(page.locator("section[class='section-faq1 background-color-blue-sakina'] div[class='padding-vertical padding-xhuge'] div:nth-child(1) div:nth-child(2) div:nth-child(1) p:nth-child(1)")).toBeVisible();

    await expect(page.locator("//div[@class='container-small']//div[@class='text-size-medium text-weight-bold'][normalize-space()='When does Wahed Invest charge fees?']")).toBeVisible();
    await expect(page.locator("section[class='section-faq1 background-color-blue-sakina'] div[class='faq1_component'] div:nth-child(2) div:nth-child(2) div:nth-child(1) p:nth-child(1)")).toBeVisible();

    await expect(page.locator("section[class='section-faq1 background-color-blue-sakina'] div:nth-child(3) div:nth-child(1) div:nth-child(1)")).toBeVisible();
    await expect(page.locator(":text-is('No, you will never be charged for an account with a $0 balance.')")).toBeVisible();


  });

  test("Verify 'Start Your Journey to Wealth' section", async ({ page }) => {

    await page.goto('https://www.wahed.com/uk/pricing');

    await scrollToElement(page.locator("//section[@class='section-cta25']//a[2]//img[1]"));

    await expect(page.getByText("Start your journey to wealth")).toBeVisible();
    await expect(page.locator("div.text-align-center").locator("div").nth(1)).toHaveText('Our halal investments are structured in accordance with Islamic principles');
    await expect(page.locator("//section[@class='section-cta25']//a[1]//img[1]")).toBeVisible();
    await expect(page.locator("//section[@class='section-cta25']//a[2]//img[1]")).toBeVisible();
    await expect(page.locator("body > div:nth-child(3) > main:nth-child(2) > section:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1)")).toBeVisible();
  });

  test("Verify Footer section", async ({ page }) => {

    await page.goto('https://www.wahed.com/uk/pricing');

    await scrollToElement(page.locator("body > div:nth-child(3) > main:nth-child(2) > footer:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > a:nth-child(6)"));

    await expect(page.locator("img.image-2:visible")).toBeVisible();
    await expect(page.locator(":text('Contact us')")).toBeVisible();
    await expect(page.locator("a:has-text('Legal')")).toBeVisible();
    await expect(page.getByText("Investor Relations")).toBeVisible();
    await expect(page.locator("a:has-text('Careers')")).toBeVisible();
    await expect(page.getByText("FAQs")).toBeVisible();
    await expect(page.getByText("uaesupport@wahed.com")).toBeVisible();
    await expect(page.locator("a:has-text('+971 445 94000')")).toBeVisible();

    await expect(page.locator(":text('You can reach us anytime between 10:00 am - 6:00 pm GST')")).toBeVisible();
    await expect(page.locator("//a[contains(text(),'Wahed Invest Limited, Office 4328, Floor 43, Addax')]")).toBeVisible();

    await scrollToElement(page.locator("div.footer5_credit-text"));

    await expect(page.locator("div[class='div-block-38'] p")).toBeVisible();
    await expect(page.locator("//p[@class='text-size-medium']")).toBeVisible();
    await expect(page.locator("//a[@href='https://www.instagram.com/wahedinvest/']//img[@class='social-icon']")).toBeVisible();
    await expect(page.locator("//a[@href='https://www.facebook.com/WahedInvest/']//img[@class='social-icon']")).toBeVisible();
    await expect(page.locator("//a[@href='https://twitter.com/wahedinvest/']//img[@class='social-icon']")).toBeVisible();
    await expect(page.locator("//footer[@class='footer8_component']//a[4]//img[1]")).toBeVisible();
    await expect(page.locator("//a[@href='https://in.linkedin.com/company/wahedinvest']//img[@class='social-icon']")).toBeVisible();

  });

});