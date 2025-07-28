//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterEditJobPost from "../../src/Recruiter/RecruiterEditJobPost"

const ResponceApi = {
  "data": [
    {
      "id": "1",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": []
      }
    },
    {
      "id": "2",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 2,
        "months_off_board": null,
        "industry": "Software",
        "vessel_type": "444",
        "location": "Mumbai",
        "starting_condition": "Immediately",
        "job_description": "Great job for good software devs",
        "responsibilities": "Code Writing",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "3"
        ],
        "categories": []
      }
    },
    {
      "id": "3",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 2,
        "months_off_board": null,
        "industry": "Software",
        "vessel_type": "444",
        "location": "Mumbai",
        "starting_condition": "Immediately",
        "job_description": "Great job for good software devs",
        "responsibilities": "Code Writing",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "3"
        ],
        "categories": [
          {
            "name": "Higher Education",
            "sub_categories": []
          },
          {
            "name": "K12",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "4",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "5",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "6",
      "type": "joblisting",
      "attributes": {
        "job_title": "web designing",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "7",
      "type": "joblisting",
      "attributes": {
        "job_title": "web designing",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "8",
      "type": "joblisting",
      "attributes": {
        "job_title": "web designing",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "Passenger Ship",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    }
  ]
}


const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
  },
  route: {
    params: {
      propsDetail: '',
      listId: 1,
      jobdesc:{
        attributes:{
          responsibilities:"old",
          job_description:"zaki"
     
      }
    }
    }
  },
  id: "RecruiterEditJobPost"
}
const screenProps1 = {

  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
  },
  route: {
    params: {
      propsDetail: '',
      listId: 1,
      jobdesc:{
        attributes:{
          responsibilities:"old",
          job_description:"zaki"
     
      }
    }
  },
  id: "RecruiterEditJobPost"
}
}
global.setTimeout=jest.fn() .mockImplementation((params : any,params2:any)=>{
  params()
  }) as any
const feature = loadFeature('./__tests__/features/RecruiterEditJobPost-scenario.feature');

defineFeature(feature, (test) => {


  beforeEach(() => {
    jest.resetModules();
    jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
    jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
  });

  test('User navigates to RecruiterEditJobPost', ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: RecruiterEditJobPost;

    given('I am a User loading RecruiterEditJobPost', () => {
      exampleBlockA = shallow(<RecruiterEditJobPost {...screenProps} />);
    });

    when('I navigate to the RecruiterEditJobPost', () => {
      instance = exampleBlockA.instance() as RecruiterEditJobPost

    });

    then('RecruiterEditJobPost will load with out errors', () => {
      expect(exampleBlockA).toBeTruthy();
      instance.delayfunction()
      instance.handleEditJobFail("test")
    });

    then('I can go back with out errors', () => {
      let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
      buttonComponent.simulate('press')
      let openPosition = exampleBlockA.findWhere((node) => node.prop('testID') === "openPosition");
      openPosition.props().onChange({ value: "test", name: "test" })
      openPosition.props().renderItem({ value: "test", name: "test" })
      let location = exampleBlockA.findWhere((node) => node.prop('testID') === "location");
      location.simulate('ChangeText', 'location');
      let typeOfShip = exampleBlockA.findWhere((node) => node.prop('testID') === "typeOfShip");
      typeOfShip.props().renderItem({ value: "test", label: "test" })
      typeOfShip.props().onChange({ value: "test", label: "test" })
      let startDate = exampleBlockA.findWhere((node) => node.prop('testID') === "startDate");
      startDate.simulate('ChangeText', 'startDate');
      let selectTo = exampleBlockA.findWhere((node) => node.prop('testID') === 'selectTo');
      selectTo.simulate('press')
      let jobTypeRadio1 = exampleBlockA.findWhere((node) => node.prop('testID') === 'jobTypeRadio1');
      jobTypeRadio1.simulate('press')
      let jobTypeRadio2 = exampleBlockA.findWhere((node) => node.prop('testID') === 'jobTypeRadio2');
      jobTypeRadio2.simulate('press')
      let jobTypeRadio3 = exampleBlockA.findWhere((node) => node.prop('testID') === 'jobTypeRadio3');
      jobTypeRadio3.simulate('press')
      let salary = exampleBlockA.findWhere((node) => node.prop('testID') === "salary");
      salary.simulate('ChangeText', 'salary');
      let jobDuretion = exampleBlockA.findWhere((node) => node.prop('testID') === "jobDuretion");
      jobDuretion.simulate('ChangeText', 'jobDuretion');
      instance.apiCallEditJob();
      let categoryResp = exampleBlockA.findWhere((node) => node.prop('data-test-id') === "category_ids");
      categoryResp.props().renderItem({})
      categoryResp.props().onChange({ value: "test", label: "test" })
      let currancyResp = exampleBlockA.findWhere((node) => node.prop('data-test-id') === "currancyTestIDEdit");
      currancyResp.props().renderItem({})
      currancyResp.props().onChange({ value: "test", label: "test" })
    });

    then('I can select Apply Now with out errors', () => {
      instance.apiCallEditJob();
      const careerMatchesApiMessage = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );

      careerMatchesApiMessage.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        careerMatchesApiMessage.messageId
      );

      careerMatchesApiMessage.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {

        }
      );

      instance.getCategoriesApiCallId = careerMatchesApiMessage.messageId;
      runEngine.sendMessage("Unit Test", careerMatchesApiMessage);

      instance.updateJobApiCallId = careerMatchesApiMessage.messageId;
      runEngine.sendMessage("Unit Test", careerMatchesApiMessage);

      instance.getCategoryApiCallId = careerMatchesApiMessage.messageId;
      runEngine.sendMessage("Unit Test", careerMatchesApiMessage);

      const jobDetailApiCall: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage),
      );
      jobDetailApiCall.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        jobDetailApiCall.messageId,
      );
      jobDetailApiCall.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        { data: {} }
      );
      instance.apiGetAccessUpdateCallId = jobDetailApiCall.messageId;
      runEngine.sendMessage("Unit Test", jobDetailApiCall);

      const propsDetail = ResponceApi.data
      instance.setState({ propsDetail: propsDetail })
    });

    then('I can select share with out errors', () => {
      const responce = "abb"
      instance.updatePostSuccesscallBack()
      instance.updatePost();


      let selectedCurrency = "INR"
      instance.handleCurrencyChange(selectedCurrency)

    });

    then('I can leave the screen with out errors', () => {
      instance.popUpModelEditJobRec()
      instance.componentWillUnmount()
      let btnApplyJobData = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnApplyJobData');
      btnApplyJobData.simulate('press')
      expect(exampleBlockA).toBeTruthy();
    });
  });


});
