Feature: JobseekerNotification

    Scenario: User navigates to JobseekerNotification
        Given I am a User loading JobseekerNotification
        When I navigate to the JobseekerNotification
        Then JobseekerNotification will load with out errors
        And JobseekerNotification will render with mock data
        And JobseekerNotification will render with empty data
        And JobseekerNotification will load notifications from the server
        And I can click the notificatio item
        And JobseekerNotification failed to load data from the server
        And I can leave the screen with out errors