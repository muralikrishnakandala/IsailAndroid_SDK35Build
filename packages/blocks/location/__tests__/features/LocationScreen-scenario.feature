Feature: LocationScreen

    Scenario: User navigates to LocationScreen
        Given I am a User loading LocationScreen
        When I navigate to the LocationScreen
        Then LocationScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors