Feature: RecruiterAdsUpload

    Scenario: User navigates to RecruiterAdsUpload
        Given I am a User loading RecruiterAdsUpload
        When I navigate to the RecruiterAdsUpload
        Then RecruiterAdsUpload will load with out errors
        And I can go back with out errors
        And I can select Apply Now with out errors
        And I can select share with out errors
        And I can leave the screen with out errors
        When i network gets called to post the details and response is not sucessfull
        When User select the Joblisting_ids
        Then Joblisting_ids get selected

        When User click on the Joblisting_ids list
        Then Joblisting_ids list get rendered on the screen
        Then i can see the alert