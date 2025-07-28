import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import React from "react";
import PromoteContent from "../../src/PromoteContent";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { PromoteRes } from "../../src/PromoteContentController";

jest.useFakeTimers();
const navigation = require("react-navigation");

const screenProps = {
  navigation: {
    navigate: jest.fn(),
    addListener: jest.fn().mockImplementation((event, callback) => {
      callback();
    }),
    goBack: jest.fn(),
  },
  id: "PromoteContent",
};

const feature = loadFeature(
  "./__tests__/features/PromoteContent-scenario.feature"
);
defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
  });

  test("User navigates to PromoteContent", ({ given, when, then }) => {
    let promotedContentBlock: ShallowWrapper;
    let instance: PromoteContent;

    given("I am a User loading PromoteContent", async () => {
      promotedContentBlock = shallow(<PromoteContent {...screenProps} />);
    });

    when("I navigate to the PromoteContent", async () => {
      instance = promotedContentBlock.instance() as PromoteContent;
    });

    then("I navigate to the Promote Content and get promotedArticles", () => {
      const mockContentData1 = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon: {
              url:
                "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
            },
             dark_icon_active: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
            },
             dark_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
            },
             light_icon: {
              url:
                "/uploads/bx_block_categories/category/light_icon/4/light.png",
            },
             light_icon_active: {
              url:
                "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
            },
             light_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             },
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_category: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                    career_counselling_program: false,
                    experiential_career_program: false,
                    college_application_program: false,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];

      let apiArticlePromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiArticlePromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiArticlePromoteContentDataCallId
      );
      apiArticlePromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedArticlesApiCallId =
        apiArticlePromoteContentDataCallId.messageId;
      runEngine.sendMessage("Unit Test", apiArticlePromoteContentDataCallId);
      expect(promotedContentBlock.length).toBe(1);
    });

    then("I navigate to the Promote Content and get blogs", () => {
      const mockContentData1 = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon: {
              url:
                "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
            },
             dark_icon_active: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
            },
             dark_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
            },
             light_icon: {
              url:
                "/uploads/bx_block_categories/category/light_icon/4/light.png",
            },
             light_icon_active: {
              url:
                "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
            },
             light_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             },
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_category: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                    career_counselling_program: false,
                    experiential_career_program: false,
                    college_application_program: false,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];

      // render Blog Promoted content api res
      let apiBlogPromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiBlogPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiBlogPromoteContentDataCallId
      );
      apiBlogPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedBlogsApiCallId =
        apiBlogPromoteContentDataCallId.messageId;
      runEngine.sendMessage("Unit Test", apiBlogPromoteContentDataCallId);
      expect(promotedContentBlock.length).toBe(1);
    });

    then("I navigate to the Promote Content and get videos", () => {
      const mockContentData1 = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon: {
              url:
                "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
            },
             dark_icon_active: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
            },
             dark_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
            },
             light_icon: {
              url:
                "/uploads/bx_block_categories/category/light_icon/4/light.png",
            },
             light_icon_active: {
              url:
                "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
            },
             light_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             },
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_category: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                    career_counselling_program: false,
                    experiential_career_program: false,
                    college_application_program: false,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];
      // render full video Promoted content api res
      let apiFullVideoPromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiFullVideoPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiFullVideoPromoteContentDataCallId
      );
      apiFullVideoPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedVideofullApiCallId =
        apiFullVideoPromoteContentDataCallId.messageId;
      runEngine.sendMessage("Unit Test", apiFullVideoPromoteContentDataCallId);
      expect(promotedContentBlock.length).toBe(1);
    });
    then("I navigate to the Promote Content and get shortVideos", () => {
      const mockContentData1 = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon: {
              url:
                "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
            },
             dark_icon_active: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
            },
             dark_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
            },
             light_icon: {
              url:
                "/uploads/bx_block_categories/category/light_icon/4/light.png",
            },
             light_icon_active: {
              url:
                "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
            },
             light_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             },
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_category: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                    career_counselling_program: false,
                    experiential_career_program: false,
                    college_application_program: false,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];

      // render short video Promoted content api res
      let apiShortVideoPromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiShortVideoPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiShortVideoPromoteContentDataCallId
      );
      apiShortVideoPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedVideoShortApiCallId =
        apiShortVideoPromoteContentDataCallId.messageId;
      runEngine.sendMessage("Unit Test", apiShortVideoPromoteContentDataCallId);
      expect(promotedContentBlock.length).toBe(1);
    });
    then("I navigate to the Promote Content and get promotedBooks", () => {
      const mockContentData1 = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon: {
              url:
                "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
            },
             dark_icon_active: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
            },
             dark_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
            },
             light_icon: {
              url:
                "/uploads/bx_block_categories/category/light_icon/4/light.png",
            },
             light_icon_active: {
              url:
                "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
            },
             light_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             },
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_category: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                    career_counselling_program: false,
                    experiential_career_program: false,
                    college_application_program: false,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];

      // render Ebook Promoted content api res
      let apiEbookPromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiEbookPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiEbookPromoteContentDataCallId
      );
      apiEbookPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedEbooksApiCallId =
        apiEbookPromoteContentDataCallId.messageId;
      runEngine.sendMessage("Unit Test", apiEbookPromoteContentDataCallId);
      expect(promotedContentBlock.length).toBe(1);
    });

    then("I navigate to the Promote Content and get liveStream", () => {
      const mockContentData1 = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon: {
              url:
                "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
            },
             dark_icon_active: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
            },
             dark_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
            },
             light_icon: {
              url:
                "/uploads/bx_block_categories/category/light_icon/4/light.png",
            },
             light_icon_active: {
              url:
                "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
            },
             light_icon_inactive: {
              url:
                "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             },
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_category: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                    career_counselling_program: false,
                    experiential_career_program: false,
                    college_application_program: false,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];

      // render Live stream Promoted content api res
      let apiliveStreamPromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiliveStreamPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiliveStreamPromoteContentDataCallId
      );
      apiliveStreamPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedLiveStreamingApiCallId =
        apiliveStreamPromoteContentDataCallId.messageId;
      runEngine.sendMessage("Unit Test", apiliveStreamPromoteContentDataCallId);
      expect(promotedContentBlock.length).toBe(1);
    });

    then("Promote Content will load with out errors", () => {
      const mockContentData1:PromoteRes[] = [
        {
          id: "1",
          type: "feature_content",
          attributes: {
             content:   {
              attributes: {
                id: 1,
             name: "Test",
             description: "Test",
             dark_icon:  "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
             dark_icon_active:"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
             dark_icon_inactive: "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
             light_icon: "/uploads/bx_block_categories/category/light_icon/4/light.png",
             light_icon_active:  "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
             light_icon_inactive: "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
             rank: null,
             show_on_landing_page: true,
             created_at: "2023-07-17T17:20:49.166+05:30",
             updated_at: "2023-07-17T17:20:49.166+05:30",
             image: null,
             sub_categories: [{
                    id: 35,
                    name: "JEE",
                    created_at: "2023-07-17T17:20:49.166+05:30",
                    updated_at: "2023-07-17T17:20:49.166+05:30",
                    parent_id: null,
                    rank: null,
                    description: null,
                    sub_heading: null,
                  }],
              }
            },
            content_id: 1,
            is_featured: true,
          }
        },
      ];

      // render Audio podcast Promoted content api res
      let apiAudioPostcastPromoteContentDataCallId = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      apiAudioPostcastPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        apiAudioPostcastPromoteContentDataCallId
      );
      apiAudioPostcastPromoteContentDataCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: mockContentData1 }
      );
      instance.getPromotedAudioPodcastApiCallId =
        apiAudioPostcastPromoteContentDataCallId.messageId;
      runEngine.sendMessage(
        "Unit Test",
        apiAudioPostcastPromoteContentDataCallId
      );

      const wrapper = shallow(instance.renderList(mockContentData1,"testTitle"))
      let promoteContent = wrapper.findWhere((node)=> node.prop('testID')=== "PromoteContentList")
        
      promoteContent.renderProp('renderItem')({item:{
        id: "1",
        type: "feature_content",
        attributes: {
           content:   {
            attributes: {
              id: 1,
           name: "Test",
           description: "Test",
           dark_icon: {
            url:
              "/uploads/bx_block_categories/category/dark_icon/4/dark.png",
          },
           dark_icon_active: {
            url:
              "/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png",
          },
           dark_icon_inactive: {
            url:
              "/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png",
          },
           light_icon: {
            url:
              "/uploads/bx_block_categories/category/light_icon/4/light.png",
          },
           light_icon_active: {
            url:
              "/uploads/bx_block_categories/category/light_icon_active/4/light_active.png",
          },
           light_icon_inactive: {
            url:
              "/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png",
           },
           rank: null,
           show_on_landing_page: true,
           created_at: "2023-07-17T17:20:49.166+05:30",
           updated_at: "2023-07-17T17:20:49.166+05:30",
           image: null,
           sub_category: [{
                  id: 35,
                  name: "JEE",
                  created_at: "2023-07-17T17:20:49.166+05:30",
                  updated_at: "2023-07-17T17:20:49.166+05:30",
                  parent_id: null,
                  rank: null,
                  description: null,
                  sub_heading: null,
                  career_counselling_program: false,
                  experiential_career_program: false,
                  college_application_program: false,
                }],
            }
          },
          content_id: 1,
          is_featured: true,
        }
      }})
      expect(promotedContentBlock.length).toBe(1);
    });
  });
});
