
Feature: RecruiterCandidate

    Scenario: User navigates to RecruiterCandidate
        Given I am a User loading RecruiterCandidate
        When I navigate to the RecruiterCandidate
        Then RecruiterCandidate will load with out errors
        And candidate info is fetched with out errors
        And name will be rendered correctly
        And I can go back with out errors
        And I can select Connect with out errors
        And I can select Reject with out errors
        And I can select download with out errors
        And I can leave the screen with out errors
        When User click on STCW certificate download button
        Then STCW certificate pdf will be download
        When User click on training certificate download button
        Then training certificate pdf will be download