Feature: Demo login
  Scenario: Valid user can sign in
    Given the demo login page is open
    When the user enters valid credentials
    Then the welcome message is shown
