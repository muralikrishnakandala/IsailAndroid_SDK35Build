Feature: Email Account Registration
    Scenario: Register Email Account
        Given I am a User attempting to Register after confirming OTP
        When I navigate to the Registration Screen
        Then I can go back with out errors
        And I can select continue with out errors
        And I can select any plan with out errors 
        And I can leave the screen with out errors
