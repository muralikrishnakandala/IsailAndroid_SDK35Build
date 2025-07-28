Feature: RecruiterProfileScreen

    Scenario: User navigates to RecruiterProfileScreen
        Given I am a User loading RecruiterProfileScreen
        When I navigate to the RecruiterProfileScreen
        Then RecruiterProfileScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
        And navigate to the ads screen
        And User navigate to the advertising plan screen
