Feature: documentstorage

    Scenario: User navigates to documentstorage
        Given I am a User loading documentstorage
        When I navigate to the documentstorage
        Then documentstorage will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can leave the screen with out errors