Feature: Edit CV1
    Scenario: Edit cv
        Given I am a User attempting to Edit my cv
        When I navigate to the Edit cv Screen
        Then I can go back with out errors
        And Form data are loaded with out errors
        And I can enter bio with out error
        And I can enter firstname with out error
        And I can enter middlename with out error
        And I can enter lastname with out error
        And I can enter rank with out error
        And I can select availability date with out error
        And I can enter email with out error
        And I can enter phone with out error
        And I can select birthdate with out error
        And I can enter birthplace with out error
        And I can enter nationality with out error
        And I can enter city with out error
        And I can enter nearest int airport with out error
        And Date picker is rendered with out error
        And I can select next with out error
        And I can leave the screen with out errors