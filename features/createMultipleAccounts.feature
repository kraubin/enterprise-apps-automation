Feature: Account Management

  @Regression
  Scenario Outline: Create multiple Salesforce Accounts

    Given I am logged into Salesforce
    When I open the Accounts page
    And I create a new Account "<AccountName>"
    Then the Account "<AccountName>" should be created successfully

    Examples:
      | AccountName |
      | TCS         |
      | Infosys     |
      | Wipro       |