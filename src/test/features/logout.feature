Feature: Logout functionality

Background:
  Given user is logged in to the application

@logout @smoke
Scenario: User logs out successfully
  When user clicks on logout button
  Then user should be redirected to login page
