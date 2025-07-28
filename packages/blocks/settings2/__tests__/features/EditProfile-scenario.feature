Feature: EditProfile

    Scenario: User navigates to EditProfile
        Given I am a User loading EditProfile
        When I navigate to the EditProfile
        Then EditProfile will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors