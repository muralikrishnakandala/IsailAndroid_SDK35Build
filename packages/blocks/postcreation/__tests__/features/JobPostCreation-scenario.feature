Feature: JobPostCreation

    Scenario: User navigates to JobPostCreation
        Given I am a User loading JobPostCreation
        When I navigate to the JobPostCreation
        Then JobPostCreation will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors
        When I enter the duration of jobDuretion
        Then i can see alert to enter jobDuretionin number
        
        When User select the currency
        Then Currency get selected

        When User click on the currency list
        Then Currency list get rendered on the screen

        When User select the category
        Then Category get selected

        When User click on the category list
        Then Category list get rendered on the screen

        When User click on the category list
        Then Category list get rendered on the screen