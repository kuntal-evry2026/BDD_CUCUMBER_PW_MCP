Feature: Products Test

Background:
  Given user navigates to the application

@addtocart @smoke @reg
Scenario Outline: Add to cart
  When User enter the username as "<username>"
  And User enter the password as "<password>"
  And user clicks on login button
  And user adds "<product>" to cart
  Then user should see the product in the cart

Examples:
  | username        | password     | product                  |
  | standard_user   | secret_sauce | Sauce Labs Backpack      |
  | standard_user   | secret_sauce | Sauce Labs Bike Light    |
  | performance_glitch_user | secret_sauce | Sauce Labs Onesie |