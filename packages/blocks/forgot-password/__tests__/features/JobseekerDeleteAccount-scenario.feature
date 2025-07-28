Feature: JobseekerDeleteAccount

    Scenario: User navigates to JobseekerDeleteAccount
        Given I am a User loading JobseekerDeleteAccount
        When I navigate to the JobseekerDeleteAccount
        Then JobseekerDeleteAccount will load with out errors
        And I can go back with out errors
        And I can select Change Password Now with out errors
        And I can leave the screen with out errors