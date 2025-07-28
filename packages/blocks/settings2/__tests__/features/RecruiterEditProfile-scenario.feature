Feature: RecruiterEditProfile

    Scenario: User navigates to RecruiterEditProfile
        Given I am a User loading RecruiterEditProfile
        When I navigate to the RecruiterEditProfile
        Then RecruiterEditProfile will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors