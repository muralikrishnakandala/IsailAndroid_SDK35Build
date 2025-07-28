Feature: AboutScreen

    Scenario: User navigates to AboutScreen
        Given I am a User loading AboutScreen
        When I navigate to the AboutScreen
        Then AboutScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors