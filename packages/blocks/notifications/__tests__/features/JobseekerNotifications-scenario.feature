Feature: JobseekerNotification

    Scenario: User navigates to JobseekerNotification
        Given I am a User loading JobseekerNotification
        When I navigate to the JobseekerNotification
        Then JobseekerNotification will load with out errors
        And I can leave the screen with out errors