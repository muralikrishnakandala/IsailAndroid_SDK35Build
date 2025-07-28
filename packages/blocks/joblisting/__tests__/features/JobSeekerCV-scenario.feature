
Feature: JobSeekerCV

    Scenario: User navigates to JobSeekerCV
        Given I am a User loading JobSeekerCV
        When I navigate to the JobSeekerCV
        Then JobSeekerCV will load with out errors
        And candidate info is fetched with out errors
        And name will be rendered correctly
        And I can go back with out errors
        And I can select Connect with out errors
        And I can select Reject with out errors
        And I can select download with out errors
        And I can leave the screen with out errors