Feature: Create Salesforce Account using JSON Test Data

    @Json
    Scenario: Create Account from JSON

        Given I am logged into Salesforce
        When I open the Accounts page
        And I create an Account from JSON
        Then the Account from JSON should be created successfully