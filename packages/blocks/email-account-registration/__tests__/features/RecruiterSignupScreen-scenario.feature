Feature: RecruiterSignupScreen

    Scenario: User navigates to RecruiterSignupScreen
        Given I am a User loading RecruiterSignupScreen
        When I navigate to the RecruiterSignupScreen
        Then RecruiterSignupScreen will load with out errors
        Then RecruiterSignupScreen click btn with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
        And I enter valid email
        And I check and render the email
        And I enter valid InputPassword
        And I check and render the InputPassword
        And I enter valid txtInputConfirmPass
        And I check and render the txtInputConfirmPass
   

   