Feature: Edit CV1
    Scenario: Edit cv
        Given I am a User attempting to Edit my cv
        When I navigate to the Edit cv Screen
        Then I can go back with out errors
        And I can enter height with out error
        And I can enter weight with out error
        And I can enter bloodGroup with out error
        And I can enter gender with out error
        And I can enter suitsize with out error
        And I can enter eyeColor with out error
        And I can enter hairColor with out error
        And I can update CV with out errors
        And I can select next with out error
        Then I can navigate to the Login screen
        And I can get create api without errors
        And I can get offline api without errors
        And I can leave the screen with out errors