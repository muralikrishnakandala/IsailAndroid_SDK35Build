Feature: jobApply

    Scenario: User navigates to jobApply
        Given I am a User loading jobApply
        When I navigate to the jobApply
        Then jobApply will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors
        When User click on upload stcw button
        Then stcw certificate will be selected
        When User click on upload training certificate button
        Then training certificate will be selected
        When User click on delete stcw button
        Then stcw certificate will be deleted
        When User click on delete training button
        Then training certificate will be deleted