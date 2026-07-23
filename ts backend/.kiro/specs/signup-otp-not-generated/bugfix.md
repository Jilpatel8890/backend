# Bugfix Requirements Document

## Introduction

During signup, the system creates the user record but fails to generate and store an OTP or send the OTP verification email. As a result, users are registered but cannot complete email verification, blocking them from accessing the application.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN a new user submits valid signup data THEN the system creates the user record but does not persist the OTP and otpExpiry fields on the user
1.2 WHEN a new user submits valid signup data THEN the system does not send an OTP verification email to the user's email address

### Expected Behavior (Correct)

2.1 WHEN a new user submits valid signup data THEN the system SHALL generate an OTP, persist it along with otpExpiry on the created user record, and return a success response
2.2 WHEN a new user submits valid signup data THEN the system SHALL send an OTP verification email containing the generated OTP to the user's email address

### Unchanged Behavior (Regression Prevention)

3.1 WHEN a user submits signup data with an already-registered email THEN the system SHALL CONTINUE TO reject the request with an "Email already exists" error
3.2 WHEN a user submits valid signup data THEN the system SHALL CONTINUE TO hash the password and create the user record with the correct role
3.3 WHEN a registered user submits a valid OTP THEN the system SHALL CONTINUE TO mark the user as verified and clear the OTP fields
3.4 WHEN a registered user submits an expired OTP THEN the system SHALL CONTINUE TO reject verification with an "OTP expired" error
3.5 WHEN a registered user submits an invalid OTP THEN the system SHALL CONTINUE TO reject verification with an "Invalid OTP" error
