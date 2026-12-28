import {test as base} from "@playwright/test";

export {expect} from "@playwright/test";

// Ad and tracking hosts that make automationexercise.com pages slow and can overlay clickable elements.
const BLOCKED_HOSTS = /googlesyndication|doubleclick|googleadservices|adservice\.google|googletagmanager|google-analytics|googletagservices|fundingchoicesmessages|amazon-adsystem|adtrafficquality/;

export const OVERLOAD_TEXT = "This website is under heavy load";

export const test = base.extend({
    context: async ({context}, use) => {
        await context.route(BLOCKED_HOSTS, (route) => route.abort());
        await use(context);
    },

    page: async ({page}, use, testInfo) => {
        await use(page);

        // When a test fails because the public site served its "queue full" page, say so in the report.
        if (testInfo.status !== testInfo.expectedStatus) {
            const overloaded = await page
                .getByText(OVERLOAD_TEXT)
                .isVisible()
                .catch(() => false);
            if (overloaded) {
                testInfo.annotations.push({
                    type: "site-overloaded",
                    description: "automationexercise.com returned its 'heavy load (queue full)' page. This is not a test bug.",
                });
            }
        }
    },
});
