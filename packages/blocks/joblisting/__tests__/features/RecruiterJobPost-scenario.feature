Feature: RecruiterJobPost

    Scenario: User navigates to RecruiterJobPost
        Given I am a User loading RecruiterJobPost
        When I navigate to the RecruiterJobPost
        Then RecruiterJobPost will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors