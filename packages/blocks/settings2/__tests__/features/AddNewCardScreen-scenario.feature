Feature: AddNewCardScreen

    Scenario: User navigates to AddNewCardScreen
        Given I am a User loading AddNewCardScreen
        When I navigate to the AddNewCardScreen
        Then I can go back with out errors
        And I can enter card name with out errors
        And I can enter card number with out errors
        And I can leave the screen with out errors
        When user selcet card expiry
        Then user click on add card button
        When Api fetching data
        Then card details submited successfully
        When user fill wrong card details
        Then user getting erros