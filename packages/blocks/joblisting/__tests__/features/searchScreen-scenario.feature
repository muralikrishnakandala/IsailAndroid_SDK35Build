Feature: SearchScreen

    Scenario: User navigates to SearchScreen
        Given I am a User loading SearchScreen
        When I navigate to the SearchScreen
        Then SearchScreen will load with out errors
        And I can enter text with out errors
        And I can open or close filters bottom sheet with out errors
        And Filters list is rendered with out errors
        And I can select apply filters with out errors
        And I can reset filters with out errors
        And I can leave the screen with out errors