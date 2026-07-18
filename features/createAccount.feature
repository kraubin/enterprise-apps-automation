Feature: Account Management

  Scenario: Create a new Salesforce Account
    Given I am logged into Salesforce
    When I open the Accounts page
    And I create a new Account
    Then the Account should be created successfully