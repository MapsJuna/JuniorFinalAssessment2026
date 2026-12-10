
Feature: User Registration

  Scenario: Register a new user and verify in Admin Panel
    Given the user opens the website and navigates to registration
    When the user enters unique registration details
    And the user selects the Do Not Use group
    And the user clicks the create account button
    Then the user should be redirected to the login screen
    When the admin logs in
    And the admin opens the Menu
    And the admin opens Admin Panel
    And the admin opens Users
    And the admin searches for the newly registered user
    Then the newly registered user should appear in the table
    When the admin activates the newly registered user
    Then the newly registered user should be active
    When the admin promotes the newly registered user to Admin
    Then the newly registered user should have the Admin role
    When the admin logs out
    And the newly registered user logs in
    Then the newly registered user should be logged in
    Then the newly registered user should have access to the Admin Panel

