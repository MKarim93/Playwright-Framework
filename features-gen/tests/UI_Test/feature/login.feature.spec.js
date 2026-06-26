// Generated from: tests\UI_Test\feature\login.feature
import { test } from "../../../../tests/UI_Test/fixture/fixtures.ts";

test.describe('Verify login', () => {

  test('Verify user is able to login with valid credentials', { tag: ['@login'] }, async ({ Given, When, Then, And, loginPage, page }) => { 
    await Given('I navigate to "https://practicetestautomation.com/practice-test-login/"', null, { loginPage }); 
    await And('I enter the username "student"', null, { loginPage }); 
    await And('I enter the password "Password123"', null, { loginPage }); 
    await When('I click the Submit button', null, { loginPage }); 
    await Then('I should verify url contains "logged-in-successfully/"', null, { page }); 
  });

  test.describe('Verify user is not able to login with following "<username>" and "<password>"', () => {

    test('Verify user is not able to login with following "incorrectUser" and "Password123"', { tag: ['@login'] }, async ({ Given, When, Then, And, loginPage, page }) => { 
      await Given('I navigate to "https://practicetestautomation.com/practice-test-login/"', null, { loginPage }); 
      await And('I enter the username "incorrectUser"', null, { loginPage }); 
      await And('I enter the password "Password123"', null, { loginPage }); 
      await When('I click the Submit button', null, { loginPage }); 
      await Then('I should verify user is not able to login and url contains "practice-test-login/"', null, { page }); 
    });

    test('Verify user is not able to login with following "student" and "incorrectPassword"', { tag: ['@login'] }, async ({ Given, When, Then, And, loginPage, page }) => { 
      await Given('I navigate to "https://practicetestautomation.com/practice-test-login/"', null, { loginPage }); 
      await And('I enter the username "student"', null, { loginPage }); 
      await And('I enter the password "incorrectPassword"', null, { loginPage }); 
      await When('I click the Submit button', null, { loginPage }); 
      await Then('I should verify user is not able to login and url contains "practice-test-login/"', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UI_Test\\feature\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":10,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://practicetestautomation.com/practice-test-login/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://practicetestautomation.com/practice-test-login/\"","children":[{"start":15,"value":"https://practicetestautomation.com/practice-test-login/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":12,"keywordType":"Context","textWithKeyword":"And I enter the username \"student\"","stepMatchArguments":[{"group":{"start":21,"value":"\"student\"","children":[{"start":22,"value":"student","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":13,"keywordType":"Context","textWithKeyword":"And I enter the password \"Password123\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Password123\"","children":[{"start":22,"value":"Password123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When I click the Submit button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then I should verify url contains \"logged-in-successfully/\"","stepMatchArguments":[{"group":{"start":29,"value":"\"logged-in-successfully/\"","children":[{"start":30,"value":"logged-in-successfully/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":16,"pickleLine":25,"tags":["@login"],"steps":[{"pwStepLine":17,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://practicetestautomation.com/practice-test-login/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://practicetestautomation.com/practice-test-login/\"","children":[{"start":15,"value":"https://practicetestautomation.com/practice-test-login/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"And I enter the username \"incorrectUser\"","stepMatchArguments":[{"group":{"start":21,"value":"\"incorrectUser\"","children":[{"start":22,"value":"incorrectUser","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"And I enter the password \"Password123\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Password123\"","children":[{"start":22,"value":"Password123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When I click the Submit button","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then I should verify user is not able to login and url contains \"practice-test-login/\"","stepMatchArguments":[{"group":{"start":59,"value":"\"practice-test-login/\"","children":[{"start":60,"value":"practice-test-login/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":24,"pickleLine":26,"tags":["@login"],"steps":[{"pwStepLine":25,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://practicetestautomation.com/practice-test-login/\"","stepMatchArguments":[{"group":{"start":14,"value":"\"https://practicetestautomation.com/practice-test-login/\"","children":[{"start":15,"value":"https://practicetestautomation.com/practice-test-login/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"And I enter the username \"student\"","stepMatchArguments":[{"group":{"start":21,"value":"\"student\"","children":[{"start":22,"value":"student","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"And I enter the password \"incorrectPassword\"","stepMatchArguments":[{"group":{"start":21,"value":"\"incorrectPassword\"","children":[{"start":22,"value":"incorrectPassword","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When I click the Submit button","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then I should verify user is not able to login and url contains \"practice-test-login/\"","stepMatchArguments":[{"group":{"start":59,"value":"\"practice-test-login/\"","children":[{"start":60,"value":"practice-test-login/","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end