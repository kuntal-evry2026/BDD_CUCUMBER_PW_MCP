# Quick Reference: New Checkout Test Integration

## Files Created ✅

| File | Location | Type | Purpose |
|------|----------|------|---------|
| `checkout.feature` | `src/test/features/` | Gherkin | BDD test scenarios for checkout |
| `CheckoutPage.ts` | `src/pages/` | Page Object | Checkout page interactions & assertions |
| `checkoutSteps.ts` | `src/test/steps/` | Step Definitions | Implementation of checkout steps |
| `CHECKOUT_TEST_IMPLEMENTATION.md` | Root | Documentation | Complete analysis & implementation guide |

---

## Scenarios Included

### 1. Complete Checkout Flow (Parametrized)
```gherkin
Scenario Outline: Add to cart + Shipping + Payment + Confirmation
  Examples: 2 data sets (2 users × 2 addresses)
```

### 2. Cart Modification
```gherkin
Scenario: Update quantity + Remove product from cart
```

### 3. Discount Validation
```gherkin
Scenario: Apply discount code + Verify price update
```

---

## Class Hierarchy (Inheritance)

```
┌─────────────────┐
│   BasePage      │
│─────────────────│
│ + fillField()   │
│ + clickElement()│
│ + waitFor...()  │
└────────┬────────┘
         │ extends
         ↓
┌─────────────────┐
│   LoginPage     │
│─────────────────│
│ + login()       │
│ + enterEmail()  │
│ + verify...()   │
└────────┬────────┘
         │ extends
         ↓
┌─────────────────────┐
│  AddToCartPage      │
│─────────────────────│
│ + searchForTire()   │
│ + clickAddToCart()  │
│ + navigateToCart()  │
└────────┬────────────┘
         │ extends
         ↓
┌──────────────────────┐
│   CheckoutPage [NEW] │
│──────────────────────│
│ + enterShipping...() │
│ + selectShipping...()│
│ + completePayment()  │
│ + verifyOrder...()   │
└──────────────────────┘
```

---

## Step Definition Mapping

### Reused Steps (No New Implementation Needed)
```
✅ Given user navigates to the application      [addToCartStep.ts]
✅ When User enter the Email as "{string}"      [addToCartStep.ts]
✅ When User enter the password as "{string}"   [addToCartStep.ts]
✅ When user clicks on login button             [loginSteps.ts + addToCartStep.ts]
✅ When user searches for "{string}"            [addToCartStep.ts]
✅ When user clicks on search button            [addToCartStep.ts]
✅ When user clicks on the first product...     [addToCartStep.ts]
✅ When user clicks on add to cart button       [addToCartStep.ts]
```

### New Steps (In checkoutSteps.ts)
```
🆕 When user proceeds to checkout
🆕 When user enters shipping first name as "{string}"
🆕 When user enters shipping last name as "{string}"
🆕 When user enters shipping street address as "{string}"
🆕 When user enters shipping city as "{string}"
🆕 When user enters shipping state as "{string}"
🆕 When user enters shipping zip code as "{string}"
🆕 When user enters shipping phone number as "{string}"
🆕 When user selects shipping method as "{string}"
🆕 When user completes the checkout process
🆕 When user navigates to the shopping cart
🆕 When user enters discount code as "{string}"
🆕 Then user should see order confirmation message
🆕 Then user should see order number displayed
🆕 Then user should see product in cart with update options
🆕 Then user should be able to remove product from cart
🆕 Then discount should be applied to order total
🆕 Then user should see updated total price
```

---

## Key Methods in CheckoutPage

### Action Methods
```typescript
proceedToCheckoutProcess()              // Navigate to checkout
enterShippingFirstName(firstName)       // Fill first name
enterShippingLastName(lastName)         // Fill last name
enterShippingAddress(address)           // Fill street address
enterShippingCity(city)                 // Fill city
selectShippingState(state)              // Select state dropdown
enterShippingZip(zipCode)               // Fill zip code
enterShippingPhone(phone)               // Fill phone
selectShippingMethod(method)            // Select shipping method
proceedToPayment()                      // Proceed to payment
enterDiscountCode(discountCode)         // Apply discount
completeCheckout()                      // Place order
```

### Verification Methods
```typescript
verifyOrderConfirmation()               // Check confirmation message
verifyDiscountApplied()                 // Validate discount applied
verifyProductInCartWithOptions()        // Check cart with update buttons
```

### Getter Methods
```typescript
getOrderNumber(): Promise<string>       // Get order number
getOrderTotal(): Promise<string>        // Get order total
```

### Shortcut Methods
```typescript
completeCheckoutFlow(...)               // Execute entire checkout flow
removeProductFromCart()                 // Remove from cart
updateProductQuantity(quantity)         // Update product quantity
navigateToCart()                        // Navigate to cart
```

---

## Locator Categories

| Category | Locators | Selector Pattern |
|----------|----------|------------------|
| **Navigation** | checkoutButton, proceedToCheckoutButton | button, data-role |
| **Shipping Form** | firstName, lastName, street, city, state, zip, phone | input, select |
| **Shipping Method** | shippingMethodRadio | input[value='...'] |
| **Payment** | placeOrderButton, nextToPaymentButton | button |
| **Discount** | discountCodeField, applyDiscountButton | input#id, button |
| **Verification** | orderConfirmation, orderNumber, orderTotal | class, element |

---

## How to Run Tests

### Run All Tests
```bash
npm test
```

### Run Checkout Tests Only
```bash
npm test -- src/test/features/checkout.feature
```

### Run with Tags
```bash
# Run all @smoke tests (including checkout)
npm test -- --tags @smoke

# Run all @reg tests (including checkout)
npm test -- --tags @reg

# Run only checkout @smoke tests
npm test -- src/test/features/checkout.feature --tags @smoke
```

### Re-run Failed Tests
```bash
npm run test:rerun
```

---

## Implementation Checklist

Before running tests, configure:

- [ ] Update `BASE_URL` in `.env.prod` (if testing different environment)
- [ ] Ensure all selectors match actual UI elements
- [ ] Update state options in `selectShippingState()` if needed
- [ ] Set `BROWSER=chrome` (or firefox/webkit) in `.env.prod`
- [ ] Verify test user credentials in Examples section

---

## Notes on Code Reusability

### ✅ What Was Reused
1. **All Login Steps**: LoginPage class methods
2. **All Search Steps**: AddToCartPage search methods
3. **All Add-to-Cart Steps**: AddToCartPage cart methods
4. **Base Methods**: fillField(), clickElement(), waitForElement()
5. **Fixture Pattern**: pageFixture.page for global page instance
6. **Hook Pattern**: Before/After hooks unchanged

### 🆕 What Was Created
1. **CheckoutPage Class**: New page object with checkout-specific methods
2. **checkoutSteps.ts**: New step definitions (12 action + 4 assertion steps)
3. **checkout.feature**: B New scenarios with realistic checkout workflow

### No Modifications Made To
- ❌ loginSteps.ts (fully reused)
- ❌ addToCartStep.ts (fully reused)
- ❌ LoginPage.ts (inherited, not modified)
- ❌ AddToCartPage.ts (inherited, not modified)
- ❌ BasePage.ts (inherited, not modified)
- ❌ hooks.ts (reused as-is)
- ❌ pageFixture.ts (reused as-is)

---

## Example Test Execution Flow

### Scenario: Complete Checkout with Discount
```
1. Given user navigates to the application
   → AddToCartPage instance created
   → Navigate to app URL

2. When User enter the Email as "demo09@tirehub.com"
   → Call addToCartPage.enterEmail()

3. When User enter the password as "epicor"
   → Call addToCartPage.enterPassword()

4. When user clicks on login button
   → Call addToCartPage.clickLoginButton()

5. When user searches for "GOODYEAR"
   → Call addToCartPage.searchForTire()

6. When user clicks on search button
   → Call addToCartPage.clickSearchButton()

7. When user clicks on the first product
   → Call addToCartPage.clickFirstProduct()

8. When user clicks on add to cart button
   → Call addToCartPage.clickAddToCartButton()

9. When user proceeds to checkout
   → CheckoutPage instance created
   → Call checkoutPage.proceedToCheckoutProcess()

10. When user enters shipping... (7 steps)
    → Call respective CheckoutPage methods

11. When user enters discount code as "SAVE10"
    → Call checkoutPage.enterDiscountCode()

12. Then discount should be applied to order total
    → Call checkoutPage.verifyDiscountApplied()

13. Then user should see updated total price
    → Call checkoutPage.getOrderTotal()
```

---

## Troubleshooting Guide

| Issue | Solution |
|-------|----------|
| Selectors not found | Update locators in CheckoutPage.ts based on actual UI |
| Shipping state dropdown empty | Add valid state codes to test data or update selector |
| Order number not displayed | Verify order confirmation page structure |
| Discount not applying | Check discount code validity and date range |
| Navigation timeout | Increase timeout or add explicit waits in methods |
| Screenshot directory error | Run `npm run pretest` to initialize directories |

---

## File Dependencies

```
checkout.feature
    ↓ uses steps from
    ├── addToCartStep.ts (login, search, add to cart)
    ├── loginSteps.ts (login button)
    └── checkoutSteps.ts (checkout-specific)
         ↓ uses methods from
         └── CheckoutPage.ts
              ├── extends AddToCartPage
              │    └── extends LoginPage
              │         └── extends BasePage
              └── uses pageFixture.page
                   ↓ provided by hooks.ts
```

---

## Summary Statistics

| Metric | Count |
|--------|-------|
| New Step Definitions | 16 |
| Reused Steps | 8 |
| New Page Methods | 14 |
| Scenarios | 3 |
| Scenario Outline Examples | 2 |
| Test Cases Generated | 5+ |
| Locators Defined | 18 |
| Tags Used | 2 (@smoke, @reg) |

