# AI Generated Test Cases (SauceDemo)

| ID | Category | Title | Preconditions | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | `Positive` | Successful Login with Valid Credentials | User is on the SauceDemo login page. | User is successfully logged in and redirected to the products page. |
| **TC-02** | `Negative` | Login with Invalid Credentials | User is on the SauceDemo login page. | User receives an error message indicating invalid credentials. |
| **TC-03** | `Boundary` | Login with Maximum Length Username | User is on the SauceDemo login page. | User is successfully logged in if the username is valid, or receives an error if not. |
| **TC-04** | `Security` | SQL Injection in Login | User is on the SauceDemo login page. | Application should not allow login and should display an error message. |
| **TC-05** | `Accessibility` | Screen Reader Compatibility on Login Page | User has a screen reader enabled. | All elements on the login page are read correctly by the screen reader. |
| **TC-06** | `Regression` | Add Product to Cart | User is logged in and on the products page. | Product is added to the cart and the cart count is updated. |
| **TC-07** | `Positive` | Logout from Application | User is logged in. | User is logged out and redirected to the login page. |
| **TC-08** | `Negative` | Add Out of Stock Product to Cart | User is logged in and on the products page with an out of stock product listed. | User receives a notification that the product is out of stock and cannot be added to the cart. |
| **TC-09** | `Boundary` | Add Maximum Quantity of a Product to Cart | User is logged in and on the products page. | The maximum quantity is added to the cart without errors. |
| **TC-10** | `Security` | Cross-Site Scripting (XSS) in Search Bar | User is logged in and on the products page. | The application should sanitize input and not execute the script. |
| **TC-11** | `Accessibility` | Keyboard Navigation on Products Page | User is on the products page. | User can navigate and interact with all elements using the keyboard. |
| **TC-12** | `Regression` | Remove Product from Cart | User is logged in, on the cart page, and has products in the cart. | Product is removed from the cart and the cart count is updated. |
