Feature: JobseekersCreateNewPassword
    Scenario: Register Email Account
        Given I am a User attempting to Register after confirming OTP
        When I navigate to the Registration Screen
        Then I enter valid password
        Then I check and render the password
        Then I enter valid new inputpassword
        Then I check and new inputpassword
        Then I enter valid new gmail
        Then I check and new gmail
        Then I can leave the screen with out errors
