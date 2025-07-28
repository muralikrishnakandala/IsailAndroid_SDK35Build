Feature: JobseekersResetPassword

Scenario: Register Jobseekers Reset Password
        Given I am a user loading JobseekersResetPassword
        When I click on back button
        Then I will be navigated to the Login Screen

Scenario: User click on email input
        Given I am a user loading JobseekersResetPassword
        When I enter text in the textinput
        Then I check and render the email   

Scenario: User click on the Verify button
        Given I am a user loading JobseekersResetPassword
        When I click on Verify for render
        Then gmailApiCallId network request is called
        When I click on Verify button
        Then gmailApiCallId network request failed           
        
