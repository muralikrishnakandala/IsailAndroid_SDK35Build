Feature: PrivacyPolicyScreen

    Scenario: User navigates to PrivacyPolicyScreen
        Given I am a User loading PrivacyPolicyScreen
        When I navigate to the PrivacyPolicyScreen
        Then PrivacyPolicyScreen will load with out errors
        And PrivacyPolicyScreen will load with error
        And I can select the button with with out errors
        And I can leave the screen with out errors