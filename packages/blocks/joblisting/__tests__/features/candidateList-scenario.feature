Feature: CandidateList

    Scenario: User navigates to CandidateList
        Given I am a User loading CandidateList
        When I navigate to the CandidateList
        Then CandidateList will load with out errors
        And CandidateList will load with error
        And I can select the button with with out errors
        And I can leave the screen with out errors