Feature: AdvertisingPlanScreen

    Scenario: User navigates to AdvertisingPlanScreen
        Given I am a User loading AdvertisingPlanScreen
        When I navigate to the AdvertisingPlanScreen
        Then AdvertisingPlanScreen will load with out errors
        And I can go back with out errors
        And Ads renders with out errors
        And I can select general options with out errors
        And I can select upload ad button with out errors
        And I can select navigateToPlanScreen ad button with out errors
        And I can leave the screen with out errors
        And I can get offline api without errors
        And I can get createStore api without errors
        And fetching user active advertising plan