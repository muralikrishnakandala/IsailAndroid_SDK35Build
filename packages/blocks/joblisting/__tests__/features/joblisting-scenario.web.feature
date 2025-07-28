Feature: joblisting

    Scenario: User navigates to joblisting
        Given I am a User loading joblisting
        When I navigate to the joblisting
        Then joblisting will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors