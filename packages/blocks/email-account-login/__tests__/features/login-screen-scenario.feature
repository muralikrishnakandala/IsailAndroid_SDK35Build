Feature: LoginScreen

    Scenario: User navigates to Email Log In
        Given I am a User attempting to Log In with a Email
        When I navigate to the Log In Screen
        Then I can select the Log In button with out errors
        And I can select the Forgot Password button with out errors
        And I can enter a email address with out errors
        And I can enter a password with out errors
        And I can slelect Register link with out errors
        And I can slelect login link with out errors
        And I can slelect background img errors
        And I can leave the screen with out errors
        When nework gets called to get login and the subscription is done
        Then i will be navigated to other screen
        When nework gets called to get login and the subscription is not done
        Then i will be navigated to other screen
