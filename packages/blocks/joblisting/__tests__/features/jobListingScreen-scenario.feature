Feature: JobListingScreen

    Scenario: User navigates to JobListingScreen
        Given I am a User loading JobListingScreen
        When I navigate to the JobListingScreen
        Then JobListingScreen will load with out errors
        And Load more works with out errors
        And Job list renders with out errors
        And Error ocures while getting job list
        And I can select the button with with out errors
        And I can leave the screen with out errors