Feature: PromoteContent

    Scenario: User Navigates to Promoted Contents
        Given I am a User loading  Promote Content
        When I navigate to the Promote Content
        Then I navigate to the Promote Content and get promotedArticles
        Then I navigate to the Promote Content and get blogs 
        Then I navigate to the Promote Content and get videos
        Then I navigate to the Promote Content and get shortVideos
        Then I navigate to the Promote Content and get promotedBooks
        Then I navigate to the Promote Content and get liveStream
        Then Promote Content will load with out errors