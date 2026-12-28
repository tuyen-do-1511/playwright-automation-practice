import {test, expect} from '../fixtures/contextMenuFixture';

test('TC-11: Right click context menu', async ({contextMenuPage}) => {
    //Step 1: Open the context menu page
    await contextMenuPage.goto();
    //Step 2: Right click the box, read the alert message and dismiss it
    const message = await contextMenuPage.rightClickHotSpot();
    //Step 3: Verify the alert message
    expect(message).toBe('You selected a context menu');
});