Feature: deeplinking

    Scenario: User navigates to deeplinking
        Given I am a User loading deeplinking
        When I navigate to the deeplinking
        Then deeplinking will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors