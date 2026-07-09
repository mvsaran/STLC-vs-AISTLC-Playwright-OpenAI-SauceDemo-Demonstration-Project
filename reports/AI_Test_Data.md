# AI Generated Synthetic Test Data Report

## 1. Authentication Test Data
- **Valid Usernames**: `standard_user`, `problem_user`
- **Invalid / Negative Usernames**: `locked_out_user`, `non_existent_user`

## 2. Checkout Form Synthetic Profiles
| First Name | Last Name | Postal Code | Category |
| :--- | :--- | :--- | :--- |
| `John` | `Doe` | `90210` | **Valid** |
| `Jane` | `Smith` | `W1A 1AA` | **Valid** |
| `A` | `B` | `12345` | **Boundary** |
| `ExtremelyLongFirstNameThatExceedsNormalLimits` | `ExtremelyLongLastNameThatExceedsNormalLimits` | `12345678901234567890` | **Boundary** |
| `Robert'); DROP TABLE Students;--` | `Smith` | `10001` | **SQLi** |
| `<script>alert('XSS')</script>` | `Doe` | `75001` | **XSS** |
| `Anna` | `O'Neil` | `ABCDE` | **Invalid** |
| `😊` | `Emoji` | `00000` | **Invalid** |
| ` LeadingSpace` | `TrailingSpace ` | `1234` | **Invalid** |

## 3. Security Payload Verification Data
- **SQL Injection Sample**: `' OR '1'='1`
- **XSS Sample**: `<script>alert('XSS')</script>`
