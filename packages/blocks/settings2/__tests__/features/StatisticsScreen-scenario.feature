Feature: StatisticsScreen

    Scenario: User navigates to StatisticsScreen
        Given I am a User loading StatisticsScreen
        When I navigate to the StatisticsScreen
        Then I can go back with out errors
        And I can leave the screen with out errors