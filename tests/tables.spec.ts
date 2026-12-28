import { test, expect } from '../fixtures/tablesFixture';

test('TC-08: Find the person with the largest due amount',
    async ({ tablesPage }) => {
        //Step 1: Navigate to the tables page
        await tablesPage.goto();
        //Step 2: Read First Name, Last Name and Due Amount of all the people in the table 1
        const people = await tablesPage.getPeople();
        //Step 3: Find the person with the largest due amount
        let max = people[0];
        for (const person of people) {
            if (person.due > max.due) {
                max = person;
            }
        }
        const personWithLargestDue = max;
        //Step 4: Verify full name of that person
        expect(`${personWithLargestDue.firstName} ${personWithLargestDue.lastName}`).toBe('Jason Doe');
    });