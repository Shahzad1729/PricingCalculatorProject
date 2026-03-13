import { Page, Locator } from '@playwright/test'

// Scroll to a specific element
export async function scrollToElement(locator: Locator) {
  await locator.scrollIntoViewIfNeeded()
}

// Scroll to bottom of page
 
export async function scrollToBottom(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight)
  })
}

 // Scroll to top of page

export async function scrollToTop(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0)
  })
}