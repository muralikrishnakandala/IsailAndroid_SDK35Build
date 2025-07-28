Feature: SignupScreen

    Scenario: Register Email Account
        Given I am a User attempting to Register after confirming OTP
        When I navigate to the Registration Screen
        Then I can go back with out errors
        And I can enter email with out errors
        And I can enter password and hide/see it with out errors
        And I can enter confirm password and hide/see it with out errors
        And I can select continue with out errors
        And I can select Login link with out errors
        And I can select click Btn with out errors
        And I can leave the screen with out errors


