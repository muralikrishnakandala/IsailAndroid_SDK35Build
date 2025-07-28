Feature: Edit CV1
    Scenario: Edit cv
        Given I am a User attempting to Edit my cv
        When I navigate to the Edit cv Screen
        Then I can go back with out errors
        And I can enter company with out error
        And I can enter vesselName with out error
        And I can enter vesselType with out error
        And I can enter vesselDmt with out error
        And I can enter vesselImo with out error
        And I can enter vesselPosition with out error
        And I can select from date with out error
        And I can select to date with out error
        And Date picker is rendered with out error
        And I can select add another with out error
        And I can select next with out error
        And I can leave the screen with out errors