Feature: Login functionality

Background:
    Given user is on the login page

Scenario: Successful login with valid credentials
    When User enters username "demo09@tirehub.com"
    And User enters password "epicor"
    And User clicks on login button
    Then User should be navigated to the dashboard

Scenario: Login with invalid username
    When User enters username "wronguser@tirehub.com"
    And User enters password "epicor"
    And User clicks on login button
    Then Login should fail