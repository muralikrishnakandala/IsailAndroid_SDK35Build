Feature: JobRecruiterListingScreen

    Scenario: User navigates to JobRecruiterListingScreen
        Given I am a User loading JobRecruiterListingScreen
        When I navigate to the JobRecruiterListingScreen
        Then JobRecruiterListingScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors