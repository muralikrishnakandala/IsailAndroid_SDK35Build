Feature: JobseekerPlanScreen

    Scenario: User navigates to JobseekerPlanScreen
        Given I am a User loading JobseekerPlanScreen
        When I navigate to the JobseekerPlanScreen
        Then JobseekerPlanScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors