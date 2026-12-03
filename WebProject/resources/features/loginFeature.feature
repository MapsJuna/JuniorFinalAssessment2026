
Feature: Login

  Scenario: Successful login
    Given the user opens the website and clicks Login
    When the user enters a valid email and password
    And the user clicks the login button
    Then the dashboard should be displayed
