Feature: RecruiterEditJobPost

    Scenario: User navigates to RecruiterEditJobPost
        Given I am a User loading RecruiterEditJobPost
        When I navigate to the RecruiterEditJobPost
        Then RecruiterEditJobPost will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors