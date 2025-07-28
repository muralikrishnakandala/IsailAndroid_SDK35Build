Feature: SignupDetailScreen
    Scenario: Register Email Account
        Given I am a User attempting to Register after confirming OTP
        When I navigate to the Registration Screen
        Then I can go back with out errors
        And I can enter first name with out errors
        And I can enter last name with out errors
        And I can enter email with out errors
        And I can enter phone number with out errors
        And I can enter seaman book with out errors
        And I can select continue with out errors
        And I can click on the date picker
        And I can select login link with out errors
        And Resume items are rendered with out erros
        And I can select btn Available
        And I can leave the screen with out errors
        When user click on continue one button
        Then user able to see continue two button
        When user click on job type button
        Then job type selected successfully
        When user click on upload photo camera button
        Then photo selected successfully
        When uplode passport certificate button
        Then passport certificate selected successfully
        When user click on continue two button
        Then user able to see signup button
        When user enter the no years of experience in textfeild which is more than 99 years
        Then user can see a alert as enter correct duration
        When user enter the no of years correct
        Then user can see the updated input with no of years
        When user click on upload stcw certificate button
        Then stcw certificate will be selected
        When user click on upload training certificate button
        Then training certificate will be selected
        When i click on login and network response is not successfull
        Then i can see the alert
        When i click on login and network response is successfull
        And I can get subscription api without errors
        And I can get createStore api without errors
        Then i will be navigate to the login screen
      