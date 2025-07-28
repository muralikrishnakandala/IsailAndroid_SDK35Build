Feature: SettingsScreen

    Scenario: User navigates to SettingsScreen
        Given I am a User loading SettingsScreen
        When I navigate to the SettingsScreen
        Then SettingsScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors