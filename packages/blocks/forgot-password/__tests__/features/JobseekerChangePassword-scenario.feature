Feature: JobseekerChangePassword

    Scenario: User navigates to JobseekerChangePassword
        Given I am a User loading JobseekerChangePassword
        When I navigate to the JobseekerChangePassword
        Then JobseekerChangePassword will load with out errors
        And I can go back with out errors
        And I can select Change Password Now with out errors
        And I can leave the screen with out errors