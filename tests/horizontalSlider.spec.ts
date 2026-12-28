import {test, expect} from '../fixtures/horizontalSliderFixture';

test('TC-10: Set the slider to 3.5', async ({horizontalSliderPage}) => {
    //Step 1: Open the horizontal slider page
    await horizontalSliderPage.goto();
   // Step 2: Read current slider value from #range
  await expect(horizontalSliderPage.value).toHaveText('0');
  //Step 3: Press ArrowRight key until the slider value is 3.5
  await horizontalSliderPage.increaseTo(3.5);
    //Step 4: Verify the slider value is 3.5
    await expect(horizontalSliderPage.value).toHaveText('3.5');
});