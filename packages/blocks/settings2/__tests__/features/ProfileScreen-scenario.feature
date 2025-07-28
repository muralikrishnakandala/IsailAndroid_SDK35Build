Feature: ProfileScreen

    Scenario: User navigates to ProfileScreen
        Given I am a User loading ProfileScreen
        When I navigate to the ProfileScreen
        Then ProfileScreen will load with out errors
        And I can enter text with out errors
        And I can select the button with with out errors
        And I can download with out errors
        And I can leave the screen with out errors

    Scenario: User navigates to ProfileScreen and try to download the pdf
        Given I am a User loading ProfileScreen
        When I navigate to the ProfileScreen