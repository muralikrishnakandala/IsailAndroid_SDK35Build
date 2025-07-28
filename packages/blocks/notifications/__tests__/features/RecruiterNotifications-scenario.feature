Feature: RecruiterNotifications

    Scenario: User navigates to RecruiterNotifications
        Given I am a User loading RecruiterNotifications
        When I navigate to the RecruiterNotifications
        Then RecruiterNotifications will load with out errors
        And I can leave the screen with out errors