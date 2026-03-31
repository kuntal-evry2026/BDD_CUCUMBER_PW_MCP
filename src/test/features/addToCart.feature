Feature: Products Test

Background:
  Given user navigates to the application

@addtocart @smoke @reg
Scenario Outline: Add to cart
  When User enter the Email as "<username>"
  And User enter the password as "<password>"
  And user clicks on login button
  And user searches for "<tire>"
  And user clicks on search button
  And user clicks on the first product from the search result
  And user clicks on add to cart button
  Then user should see the product in the cart

Examples:
  | username              | password | tire        |
  | demo09@tirehub.com   | epicor   | GOODYEAR    |
  | demo1670@tirehub.com | epicor   | VANTAGE UHP |