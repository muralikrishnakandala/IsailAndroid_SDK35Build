Feature: jobdetail

    Scenario: User navigates to jobdetail
        Given I am a User loading jobdetail
        When I navigate to the jobdetail
        Then jobdetail will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors