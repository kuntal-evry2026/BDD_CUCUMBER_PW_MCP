Feature: Login functionality

Background:
    Given user is on the login page

Scenario: Successful login with valid credentials
    When User enters username "standard_user"
    And User enters password "secret_sauce"
    And User clicks on login button
    Then User should be navigated to the dashboard

Scenario: Login with invalid username
    When User enters username "wrong_user"
    And User enters password "secret_sauce"
    And User clicks on login button
    Then Login should fail