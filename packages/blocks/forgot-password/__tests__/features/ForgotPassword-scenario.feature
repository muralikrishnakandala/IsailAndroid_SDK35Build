Feature: ForgotPassword 

    Scenario: User navigates to forgot password
        Given I am a User attempting to enter with a Email
        When I navigate to the forgot password Screen
        Then I can select the submit button with out errors
        And I can enter a email address with out errors
        And I can leave the screen with out errors
        And I can set state on focus

    Scenario: User navigates to new password
        Given I am a User attempting to reset password
        When I navigate to the reset password screen
        Then I can select the confirm button with out errors
        And I can enter a password with out errors
        And I can enter a confirm password with out errors
        And I can leave the screen without errors
