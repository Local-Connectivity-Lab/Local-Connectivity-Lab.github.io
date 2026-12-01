import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test.describe('Layout', () => {
    test('has expected header and footer content', async ({ page }) => {
        await expect(page.locator('data-test=site-header')).toBeVisible();
        await expect(page.locator('data-test=site-footer')).toBeVisible();
    });

    test('header links work correctly', async ({ page }) => {
        const logoLink = page.locator('data-test=site-logo-link');
        await expect(logoLink).toBeVisible();
        await logoLink.click();
        await expect(page).toHaveURL('/');
    });

    test('navigation menu is present', async ({ page }) => {
        const navMenu = page.locator('data-test=site-nav');
        await expect(navMenu).toBeVisible();
    });

    test('social links are present', async ({ page }) => {
        const socials = [
            { name: 'instagram', href: 'https://www.instagram.com/seattlecommnet/' },
            { name: 'x', href: 'https://x.com/SeattleCommNet' },
            { name: 'facebook', href: 'https://www.facebook.com/SeattleCommNet' },
            { name: 'bluesky', href: 'https://bsky.app/profile/seattlecommunitynetwork.org' },
            { name: 'linkedin', href: 'https://www.linkedin.com/company/seattle-community-network/posts/?feedView=all' }
        ];

        for (const social of socials) {
            const link = page.locator(`data-test=social-${social.name}`);
            await expect(link).toBeVisible();
            await expect(link).toHaveAttribute('href', social.href);
        }
    });
});
