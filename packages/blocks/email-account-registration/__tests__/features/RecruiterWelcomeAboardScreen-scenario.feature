Feature: RecruiterWelcomeAboardScreen

    Scenario: User navigates to RecruiterWelcomeAboardScreen
        Given I am a User loading RecruiterWelcomeAboardScreen
        When I navigate to the RecruiterWelcomeAboardScreen
        Then RecruiterWelcomeAboardScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors