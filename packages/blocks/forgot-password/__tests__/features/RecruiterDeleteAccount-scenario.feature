Feature: RecruiterDeleteAccount

    Scenario: User navigates to RecruiterDeleteAccount
        Given I am a User loading RecruiterDeleteAccount
        When I navigate to the RecruiterDeleteAccount
        Then RecruiterDeleteAccount will load with out errors
        And I can go back with out errors
        And I can select Change Password Now with out errors
        And I can leave the screen with out errors