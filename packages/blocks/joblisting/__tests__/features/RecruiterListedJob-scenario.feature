Feature: RecruiterListedJob

    Scenario: User navigates to RecruiterListedJob
        Given I am a User loading RecruiterListedJob
        When I navigate to the RecruiterListedJob
        Then RecruiterListedJob will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors