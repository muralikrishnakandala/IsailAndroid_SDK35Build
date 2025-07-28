Feature: RecruiterPlanScreen

    Scenario: User navigates to RecruiterPlanScreen
        Given I am a User loading RecruiterPlanScreen
        When I navigate to the RecruiterPlanScreen
        Then RecruiterPlanScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors