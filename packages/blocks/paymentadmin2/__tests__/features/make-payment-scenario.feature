Feature: MakePaymentScreen
    Scenario: Register Email Account
        Given I am a User attempting to Register after confirming OTP
        When I navigate to the Registration Screen
        Then I can select continue with out errors
        And I can leave the screen with out errors
        And I can leave when API return errors
        When i get the enter flatrate promo code
        Then i can see the promocode
        When click on apply to apply code
        Then i can see the price at promocode price
        When i enter the dicount promo code
        Then i can see the dicount promo code
        When click on apply to apply code
        Then i can see the price at promocode price
        When network gets called to post payment in offline
        Then i will be navigate to profile screen
        When i enter the cvv input
        Then i can see the cvv