import {test as base} from "./base";
import RandomData from "../helpers/randomData";

export {expect} from "./base";

async function readApiResponse(response, action) {
    const text = await response.text();
    try {
        return JSON.parse(text);
    } catch {
        throw new Error(`${action} did not return JSON (HTTP ${response.status()}). The site may be overloaded. Body starts with: ${text.slice(0, 200)}`);
    }
}

export const test = base.extend({
    // Creates a random user through the API (one request instead of the full UI flow) and deletes it afterwards.
    signUp: async ({playwright, baseURL}, use) => {
        const request = await playwright.request.newContext({baseURL});
        const data = RandomData.getForm();
        const user = {
            name: data.firstName,
            email: data.email,
            password: data.password,
        };

        const createResponse = await request.post("/api/createAccount", {
            form: {
                name: user.name,
                email: user.email,
                password: user.password,
                title: "Mr",
                birth_date: "1",
                birth_month: "January",
                birth_year: "1990",
                firstname: data.firstName,
                lastname: data.lastName,
                company: `${data.company} Inc.`,
                address1: data.address,
                address2: data.address2,
                country: "United States",
                zipcode: data.zipCode,
                state: data.state,
                city: data.city,
                mobile_number: data.phoneNumber,
            },
        });
        const created = await readApiResponse(createResponse, "Creating the test user");
        if (created.responseCode !== 201) {
            throw new Error(`Creating the test user failed: ${JSON.stringify(created)}`);
        }

        await use(user);

        // Some tests delete the account through the UI already; a "not found" answer here is expected then.
        await request
            .delete("/api/deleteAccount", {form: {email: user.email, password: user.password}})
            .catch(() => {});
        await request.dispose();
    },
});
