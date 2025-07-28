Feature: RecentJobsScreen

    Scenario: User navigates to RecentJobsScreen
        Given I am a User loading RecentJobsScreen
        When I navigate to the RecentJobsScreen
        Then RecentJobsScreen will load with out errors
        And Load more works with out errors
        And Job list renders with out errors
        And Error ocures while getting job list
        And I can select the button with with out errors
        And I can leave the screen with out errors