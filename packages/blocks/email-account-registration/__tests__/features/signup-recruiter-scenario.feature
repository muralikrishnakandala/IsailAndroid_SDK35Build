Feature: SignupRecruiterScreen
    Scenario: Register Email Account
        Given I am a User attempting to Register after confirming OTP
        When I navigate to the Registration Screen
        Then I enter valid phone
        Then I Enter valid location/country
        Then I enter valid company name
        Then I enter valid email
        Then I enter lastName
        Then I enter firstName
        Then I can select continue with out errors
        And I can leave the screen with out errors
        And I check and render the email
        When i click on login and network response is not successfull
        Then I can get subscription api without errors
        And I can get offline api without errors
        And I can get createStore api without errors
        Then i can see the alert
