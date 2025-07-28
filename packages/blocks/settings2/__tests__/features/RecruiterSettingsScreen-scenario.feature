Feature: RecruiterSettingsScreen

    Scenario: User navigates to RecruiterSettingsScreen
        Given I am a User loading RecruiterSettingsScreen
        When i navigated to the RecruiterSettingsScreen and network gets called to get card details
        When i navigated to the RecruiterSettingsScreen and network gets called to get card details
        When I navigate to the RecruiterSettingsScreen
        Then RecruiterSettingsScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors
        And User navigate to the card details screen