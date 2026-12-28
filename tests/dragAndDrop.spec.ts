import {test, expect} from '../fixtures/dragAndDropFixture';
test('TC-09: Drag column A onto column B', async ({dragAndDropPage}) => {
    //Step 1: Open the drag and drop page
    await dragAndDropPage.goto();
    //Step 2: Drag column A onto column B
    await dragAndDropPage.columnA.dragTo(dragAndDropPage.columnB);
    //Step 3:Verify #column-a now shows text "B"
    await expect(dragAndDropPage.columnA).toHaveText('B');
    //Step 4: Verify #column-b now shows text "A"
    await expect(dragAndDropPage.columnB).toHaveText('A');
});
