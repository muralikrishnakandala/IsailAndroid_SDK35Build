//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterListedJob from "../../src/Recruiter/RecruiterListedJob"
jest.useFakeTimers()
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
    addListener: jest.fn((event, callback) => {
      if (event === 'focus') {
        callback(); // Simulate focus event
      }
    })
  },
  route: { params: { propsDetail: '' } },
  id: "RecruiterListedJob"
}

const mockMessage = {
  id: 'RestAPIResponceMessage',
  getData: jest.fn(),
};

const feature = loadFeature('./__tests__/features/RecruiterListedJob-scenario.feature');

defineFeature(feature, (test) => {


  beforeEach(() => {
    jest.resetModules();
    jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
    jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('User navigates to RecruiterListedJob', ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: RecruiterListedJob;

    given('I am a User loading RecruiterListedJob', () => {
      exampleBlockA = shallow(<RecruiterListedJob {...screenProps} />);
    });

    when('I navigate to the RecruiterListedJob', () => {
      instance = exampleBlockA.instance() as RecruiterListedJob

    });

    then('RecruiterListedJob will load with out errors', () => {
      instance.getFullNameFailurecallBacks(ResponceApi);
      instance.getFullNameSuccesscallBacks(ResponceApi);
      instance.gotoCondidate();
      instance.getFullNameOfProfile();
      expect(screenProps.navigation.addListener).toHaveBeenCalledWith('focus', expect.any(Function));
      expect(exampleBlockA).toBeTruthy();
    });

    then('I can go back with out errors', () => {
      let btnSearchBar = exampleBlockA.findWhere((node) => node.prop('testID') === 'SearchBar');
      btnSearchBar.simulate('input')
      btnSearchBar.renderProp("onChangeText")(instance.searchFilterFunctionlisted())

      let Modal = exampleBlockA.findWhere((node) => node.prop('testID') === "Modal");
      Modal.simulate('onRequestClose')

      let btnFlatlist = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnFlatlist');
      let renderItem = btnFlatlist.renderProp("renderItem")({ item: instance.state.VerticalDataArray })
      btnFlatlist.renderProp("ItemSeparatorComponent")(instance.renderSeparator())

      let menuTrigger = renderItem.findWhere((node) => node.prop('testID') === 'menuTrigger');
      menuTrigger.simulate("press")

    });

    then('I can select Apply Now with out errors', () => {
      instance.apiCalllistedjobs();
      instance.renderSeparator()
      const item = 1
      instance.CandidatesModelButton(item)
      instance.EditModelButton(item)
      instance.RemoveListedJobModelButton(item)
      instance.onRemoveConfirmPress()
      instance.removeListedJobSuccessCallback()
      instance.listedJobFailurecallBack()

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
      instance.apiGetAccessUpdateCallIds = jobDetailApiCall.messageId;
      runEngine.sendMessage("Unit Test", jobDetailApiCall);

    });

    then('I can select share with out errors', () => {
      let RecruiterNotifications = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "RecruiterNotifications"
      );
      RecruiterNotifications.simulate("press");
    });

    then('I can leave the screen with out errors', () => {
      instance.componentWillUnmount()
      expect(exampleBlockA).toBeTruthy();
    });
  });
});
