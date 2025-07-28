Feature: FrequencyScreen

    Scenario: User navigates to FrequencyScreen
        Given I am a User loading FrequencyScreen
        When I navigate to the FrequencyScreen
        Then FrequencyScreen will load with out errors
        And I can go back with out errors
        And Ads renders with out errors
        And I can select frequency options with out errors
        And I can leave the screen with out errors