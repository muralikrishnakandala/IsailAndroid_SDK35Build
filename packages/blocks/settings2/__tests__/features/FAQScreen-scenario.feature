Feature: FAQScreen

    Scenario: User navigates to FAQScreen
        Given I am a User loading FAQScreen
        When I navigate to the FAQScreen
        Then FAQScreen will load with out errors
        And FAQScreen will load with error
        And I can select the button with with out errors
        And I can leave the screen with out errors