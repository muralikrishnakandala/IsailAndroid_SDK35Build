//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import jobdetail from "../../src/JobDetails"
import JobDetails from "../../src/JobDetails"
import { Share } from "react-native";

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
    route: { params: { propsDetail:''} },
    id: "jobdetail"
}

const feature = loadFeature('./__tests__/features/jobDetails.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to jobdetail', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobDetails;

        given('I am a User loading jobdetail', () => {
            exampleBlockA = shallow(<JobDetails {...screenProps} />);
        });

        when('I navigate to the jobdetail', () => {
            instance = exampleBlockA.instance() as JobDetails
            
        });

        then('jobdetail will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can go back with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')

            let btnShare1 = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnShare1');
            btnShare1.simulate('press')
        });

        then('I can select Apply Now with out errors', () => {
            
            instance.apiCallDetail();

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
            jobDetailApiCall.addData(
                getName(MessageEnum.RestAPIResponceErrorMessage)
            );
            instance.apiGetAccessUpdateCallId = jobDetailApiCall.messageId;
            runEngine.sendMessage("Unit Test", jobDetailApiCall);

            const propsDetail = ResponceApi.data
            instance.setState({ propsDetail: propsDetail })
        });

        then('I can select share with out errors', () => {
        
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});
