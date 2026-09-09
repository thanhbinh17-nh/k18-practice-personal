import { test } from "./fixture/materialpage-fixture";
import { PersonalNotes } from "./pom/05-personalnotes-pom";

test("Personal Notes", async ({ page, materialBasePage }) => {
  const personalNotes = new PersonalNotes(page);

  await test.step("Click Bai hoc 4: Personal notes", async () => {
    await materialBasePage.gotoPage(materialBasePage.personalNote);
  });

  await test.step("Add new 10 notes", async () => {
    await personalNotes.addNewNote();
  });

  await test.step("Search", async () => {
    await personalNotes.searchKeyword("AI");
  });

  await test.step("Verify all notes contain keyword", async () => {
    await personalNotes.verifyAllResultsContainKeyword("AI");
  });
});
