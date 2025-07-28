Feature: appliedJob

    Scenario: User navigates to appliedJob
        Given I am a User loading appliedJob
        When I navigate to the appliedJob
        Then appliedJob will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors