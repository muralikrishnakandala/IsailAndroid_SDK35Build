//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import PromoteContent from "../../src/PromoteContent.web"
const navigation = require("react-navigation");



const props = {
  navigation: navigation,
  id: "PromoteContent",
   match: jest.fn(),
  classes: {},

 
};


const feature = loadFeature(
  "./__tests__/features/PromoteContent-scenario.web.feature"
);


defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User Navigates to Promoted Contents", ({given, when, then })=>{

    let PromoteContentWrapper: ShallowWrapper;
    let instance: PromoteContent;

    given("I am a User loading  Promote Content", () => {
      PromoteContentWrapper = shallow(<PromoteContent  {...props} />);
    
    });

    when("I navigate to the Promote Content", () => {
      instance = PromoteContentWrapper.instance() as PromoteContent;
    });
    then("I navigate to the Promote Content and get promotedArticles", () => {

  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]
      


      let apiArticlePromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
      apiArticlePromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiArticlePromoteContentDataCallId);
      apiArticlePromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
      instance.getPromotedArticlesApiCallId = apiArticlePromoteContentDataCallId
      runEngine.sendMessage("Unit Test", apiArticlePromoteContentDataCallId);
      expect(PromoteContentWrapper.length).toBe(1)
    });
    

    then("I navigate to the Promote Content and get blogs", () => {

  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]
      


    // render Blog Promoted content api res
    let apiBlogPromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
    apiBlogPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiBlogPromoteContentDataCallId);
    apiBlogPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
    instance.getPromotedBlogsApiCallId = apiBlogPromoteContentDataCallId
    runEngine.sendMessage("Unit Test", apiBlogPromoteContentDataCallId);
    expect(PromoteContentWrapper.length).toBe(1)
    });

    then("I navigate to the Promote Content and get videos", () => {

  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]
   // render full video Promoted content api res
     let apiFullVideoPromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
     apiFullVideoPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiFullVideoPromoteContentDataCallId);
     apiFullVideoPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
     instance.getPromotedVideofullApiCallId = apiFullVideoPromoteContentDataCallId
     runEngine.sendMessage("Unit Test", apiFullVideoPromoteContentDataCallId);
     expect(PromoteContentWrapper.length).toBe(1)
    });
    then("I navigate to the Promote Content and get shortVideos", ()=>{
  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]

       // render short video Promoted content api res
       let apiShortVideoPromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
       apiShortVideoPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiShortVideoPromoteContentDataCallId);
       apiShortVideoPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
       instance.getPromotedVideoShortApiCallId = apiShortVideoPromoteContentDataCallId
       runEngine.sendMessage("Unit Test", apiShortVideoPromoteContentDataCallId);
       expect(PromoteContentWrapper.length).toBe(1)
    })    
    then("I navigate to the Promote Content and get promotedBooks", ()=>{
  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]

 // render Ebook Promoted content api res
 let apiEbookPromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
 apiEbookPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiEbookPromoteContentDataCallId);
 apiEbookPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
 instance.getPromotedEbooksApiCallId = apiEbookPromoteContentDataCallId
 runEngine.sendMessage("Unit Test", apiEbookPromoteContentDataCallId);
 expect(PromoteContentWrapper.length).toBe(1)
})

then("I navigate to the Promote Content and get liveStream", ()=>{
  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]

   // render Live stream Promoted content api res
   let apiliveStreamPromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
   apiliveStreamPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiliveStreamPromoteContentDataCallId);
   apiliveStreamPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
   instance.getPromotedLiveStreamingApiCallId = apiliveStreamPromoteContentDataCallId
   runEngine.sendMessage("Unit Test", apiliveStreamPromoteContentDataCallId);
   expect(PromoteContentWrapper.length).toBe(1)
})




    then("Promote Content will load with out errors", () => {

      
  const mockContentData1 = [{"id":"1","type":"feature_content","attributes":{"id":1,"content_id":1,"is_featured":true,"content":[{"id":"1","type":"content","attributes":{"id":1,"name":"Headline","description":"<p>Content</p>","image":null,"video":null,"audio":null,"study_material":null,"category":{"id":4,"name":"Competitive Exams","created_at":"2023-07-17T17:20:49.157+05:30","updated_at":"2023-07-18T16:46:20.993+05:30","admin_user_id":null,"rank":null,"light_icon":{"url":"/uploads/bx_block_categories/category/light_icon/4/light.png"},"light_icon_active":{"url":"/uploads/bx_block_categories/category/light_icon_active/4/light_active.png"},"light_icon_inactive":{"url":"/uploads/bx_block_categories/category/light_icon_inactive/4/light_inactive.png"},"dark_icon":{"url":"/uploads/bx_block_categories/category/dark_icon/4/dark.png"},"dark_icon_active":{"url":"/uploads/bx_block_categories/category/dark_icon_active/4/dark_active.png"},"dark_icon_inactive":{"url":"/uploads/bx_block_categories/category/dark_icon_inactive/4/dark_inactive.png"},"identifier":"competitive_exams","show_on_landing_page":true},"sub_category":{"id":35,"name":"JEE","created_at":"2023-07-17T17:20:49.166+05:30","updated_at":"2023-07-17T17:20:49.166+05:30","parent_id":null,"rank":null,"description":null,"sub_heading":null,"career_counselling_program":false,"experiential_career_program":false,"college_application_program":false},"language":{"id":7,"name":"Gujarati","language_code":"gu","created_at":"2023-07-17T17:20:49.268+05:30","updated_at":"2023-07-17T17:20:49.268+05:30","is_content_language":null,"is_app_language":null},"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"contentable":{"data":{"id":"1","type":"content_text","attributes":{"id":1,"headline":"Headline","content":"<p>Content</p>","images":[],"videos":[],"hyperlink":"","featured":false,"popular":false,"affiliation":"","career_expert":{"id":1,"name":"Test","description":"Test","designation":"Test","status":"Test","price":"0.0","created_at":"2023-07-18T16:47:07.355+05:30","updated_at":"2023-07-18T16:47:07.355+05:30","image":{"url":"/uploads/bx_block_experts/career_expert/image/1/Screenshot_from_2023-07-18_13-56-37.png"},"rating":null,"heading":null,"category_id":4,"sub_category_id":35,"avg_rating":null,"tag_list":[],"follow":false},"bookmark":null,"tags":[],"follow":null,"content_type":{"id":1,"name":"News Articles","type":"Text","created_at":"2023-07-17T17:20:49.286+05:30","updated_at":"2023-07-17T17:20:49.286+05:30","identifier":"news_article","rank":null},"view_count":0,"created_at":"2023-07-18T16:47:39.414+05:30","updated_at":"2023-07-18T16:47:39.414+05:30","content_id":1,"author":null}}},"feature_article":false,"feature_video":false,"is_trending":false,"is_popular":false,"is_recommended":null,"recently_added":true,"tag_list":[],"status":"publish","publish_date":"2023-07-18T16:47:00.000+05:30","view_count":0,"author_id":null,"created_at":"2023-07-18T16:47:39.421+05:30","updated_at":"2023-07-18T16:47:39.421+05:30","bookmark":null,"follow":null,"content_provider":null,"author":null}}]}}]
      
   // render Audio podcast Promoted content api res
      let apiAudioPostcastPromoteContentDataCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
      apiAudioPostcastPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiAudioPostcastPromoteContentDataCallId);
      apiAudioPostcastPromoteContentDataCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {"data":mockContentData1});
      instance.getPromotedAudioPodcastApiCallId = apiAudioPostcastPromoteContentDataCallId
      runEngine.sendMessage("Unit Test", apiAudioPostcastPromoteContentDataCallId);
      expect(PromoteContentWrapper.length).toBe(1)

     });




  })

});