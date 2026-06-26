@login
Feature: Verify login

    Feature Description

    Verify user is able to login with valid and invalid credentials

    Background: Navigate to login page

    Scenario: Verify user is able to login with valid credentials
        Given I navigate to "https://practicetestautomation.com/practice-test-login/"
        And I enter the username "student"
        And I enter the password "Password123"
        When I click the Submit button
        Then I should verify url contains "logged-in-successfully/"

        Scenario Outline: Verify user is not able to login with following "<username>" and "<password>"
        Given I navigate to "https://practicetestautomation.com/practice-test-login/"
        And I enter the username "<username>"
        And I enter the password "<password>"
        When I click the Submit button
        Then I should verify user is not able to login and url contains "practice-test-login/"
    Examples:
        | username       | password       |
        | incorrectUser  | Password123    |
        | student        | incorrectPassword |

