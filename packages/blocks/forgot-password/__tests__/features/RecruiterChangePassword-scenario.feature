Feature: RecruiterChangePassword

    Scenario: User navigates to RecruiterChangePassword
        Given I am a User loading RecruiterChangePassword
        When I navigate to the RecruiterChangePassword
        Then RecruiterChangePassword will load with out errors
        And I can go back with out errors
        And I can select Change Password Now with out errors
        And I can leave the screen with out errors