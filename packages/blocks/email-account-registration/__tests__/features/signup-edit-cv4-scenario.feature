Feature: Edit CV1
    Scenario: Edit cv
        Given I am a User attempting to Edit my cv
        When I navigate to the Edit cv Screen
        Then I can go back with out errors
        And I can enter authority with out error
        And I can enter grade with out error
        And I can enter numberid with out error
        And I can select date of issue with out error
        And I can select date of expiry with out error
        And I can select date of revalidated with out error
        And I can enter country of issue with out error
        And Date picker is rendered with out error
        And I can select add another with out error
        And I can select next with out error
        And I can leave the screen with out errors