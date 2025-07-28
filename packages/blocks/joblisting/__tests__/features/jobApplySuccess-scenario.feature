Feature: jobApplySuccess

    Scenario: User navigates to jobApplySuccess
        Given I am a User loading jobApplySuccess
        When I navigate to the jobApplySuccess
        Then jobApplySuccess will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors