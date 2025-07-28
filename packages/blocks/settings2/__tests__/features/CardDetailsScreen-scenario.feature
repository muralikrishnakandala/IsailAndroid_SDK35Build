Feature: CardDetailsScreen

    Scenario: User navigates to CardDetailsScreen
        Given I am a User loading CardDetailsScreen
        When I navigate to the CardDetailsScreen
        Then I can go back with out errors
        And I can select add new card with out errors
        And I can leave the screen with out errors
        And user click on add new card button