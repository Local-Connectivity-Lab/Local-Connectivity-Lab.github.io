import { expect, test } from '@playwright/test';
import { expectH1AndTitle, expectSections, expectLinks } from './lib/lib';

test.beforeEach(async ({ page }) => {
    await page.goto('/about-us');
});

test.describe('About', () => {
    test('has expected content', async ({ page }) => {
        await expectH1AndTitle({
            page,
            h1 : "Local Connectivity Lab",
            title: "About Us - Seattle Community Network"
        });

        await expectSections({
            page,
            pageName: 'about-us',
            sections: [
                "lcl",
                'mission',
                'vision',
                'values',
                'leadership',
                'social'
            ]
        });
    });

    test('main CTAs link correctly', async ({ page }) => {
        await expectLinks({
            page,
            pageName: 'about-us',
            links: [
                {
                    linkLocator: 'donate-cta',
                    destLocator: 'h1',
                    destText : "Make a Donation"
                }
            ]
        });
    });

    test('lead bio popup opens and closes', async ({ page }) => {
        const dialog = page.locator('dialog');

        // the popup needs the page's JavaScript, so wait for it to finish loading
        await page.waitForLoadState('networkidle');
        await page.locator('[data-test^="about-us-bio-"]').first().click();
        await expect(dialog).toBeVisible();

        await page.locator('data-test=about-us-bio-close').click();
        await expect(dialog).toBeHidden();
    });
});
