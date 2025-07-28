Feature: Onboardingscreen

    Scenario: User navigates to Onboardingscreen
        Given I am a User loading Onboardingscreen
        When I navigate to the Onboardingscreen
        Then Onboardingscreen will load with out errors
        And I can choose Opportunity button
        And I can choose Recruter button
        And I can select Recruter button
        And I can select Opportunity button
        And I can press button Continue button
        And I can leave the screen with out errors