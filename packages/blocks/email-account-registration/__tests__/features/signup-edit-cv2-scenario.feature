Feature: Edit CV1
    Scenario: Edit cv
        Given I am a User attempting to Edit my cv
        When I navigate to the Edit cv Screen
        Then I can go back with out errors
        And I can enter sid with out error
        And I can enter passport with out error
        And I can select expiry with out error
        And I can enter US visa detail with out error
        And I can enter seaman number with out error
        And I can enter place of issue with out error
        And I can select issue date with out error
        And I can select expiry date with out error
        And I can select add another with out error
        And Date picker is rendered with out error
        And I can select next with out error
        And I can leave the screen with out errors