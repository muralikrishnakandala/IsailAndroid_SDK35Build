Feature: TermConditionScreen

    Scenario: User navigates to TermConditionScreen
        Given I am a User loading TermConditionScreen
        When I navigate to the TermConditionScreen
        Then TermConditionScreen will load with out errors
        And TermConditionScreen will load with error
        And I can select the button with with out errors
        And I can leave the screen with out errors