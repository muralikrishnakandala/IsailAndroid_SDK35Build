//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";
import AppliedJob from "../../src/appliedJob"

const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
    addListener: (eventName, callback) => {
      callback();
    },
  },
  id: "AppliedJob"
}

const VerticalDataArray = {
  data: [
    {
      id: "1",
      type: "joblisting",
      attributes: {
        job_title: "Software dev",
        position_location: "abc",
        salary_range: 560000,
        duration_of_position: "Temporary",
        months_on_board: 12,
        months_off_board: null,
        industry: "software",
        vessel_type: "444",
        location: "chandigarh",
        starting_condition: "imidiate",
        job_description: "abc",
        responsibilities: "front end developer",
        required_certifications: [
          "abc",
          "123"
        ],
        positions: [
          "abc"
        ],
        categories: []
      }
    },
    {
      id: "2",
      type: "joblisting",
      attributes: {
        job_title: "Software dev",
        position_location: "abc",
        salary_range: 560000,
        duration_of_position: "Temporary",
        months_on_board: 2,
        months_off_board: null,
        industry: "Software",
        vessel_type: "444",
        location: "Mumbai",
        starting_condition: "Immediately",
        job_description: "Great job for good software devs",
        responsibilities: "Code Writing",
        required_certifications: [
          "abc",
          "123"
        ],
        positions: [
          "3"
        ],
        categories: []
      }
    },
    {
      id: "3",
      type: "joblisting",
      attributes: {
        job_title: "Software dev",
        position_location: "abc",
        salary_range: 560000,
        duration_of_position: "Temporary",
        months_on_board: 2,
        months_off_board: null,
        industry: "Software",
        vessel_type: "444",
        location: "Mumbai",
        starting_condition: "Immediately",
        job_description: "Great job for good software devs",
        responsibilities: "Code Writing",
        required_certifications: [
          "abc",
          "123"
        ],
        positions: [
          "3"
        ],
        categories: [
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
      id: "4",
      type: "joblisting",
      attributes: {
        job_title: "Software dev",
        position_location: "abc",
        salary_range: 560000,
        duration_of_position: "Temporary",
        months_on_board: 12,
        months_off_board: null,
        industry: "software",
        vessel_type: "444",
        location: "chandigarh",
        starting_condition: "imidiate",
        job_description: "abc",
        responsibilities: "front end developer",
        required_certifications: [
          "abc",
          "123"
        ],
        positions: [
          "abc"
        ],
        categories: [
          {
            name: "K12",
            sub_categories: []
          },
          {
            name: "Higher Education",
            sub_categories: []
          }
        ]
      }
    }
  ]
}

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

const feature = loadFeature('./__tests__/features/appliedJob-scenario.feature');

defineFeature(feature, (test) => {


  beforeEach(() => {
    jest.resetModules();
    jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
    jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
  });

  test('User navigates to appliedJob', ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: AppliedJob;

    given('I am a User loading appliedJob', () => {
      exampleBlockA = shallow(<AppliedJob {...screenProps} />);
    });

    when('I navigate to the appliedJob', () => {
      instance = exampleBlockA.instance() as AppliedJob
    });

    then('appliedJob will load with out errors', () => {
      instance.jobTitle()
      instance.renderSeparator()
      expect(exampleBlockA).toBeTruthy();
    });

        then('I can enter text with out errors', () => {
            instance.apiCallAppliedJob()
            const Data = VerticalDataArray?.data
            instance.AppliedJobSuccesscallBack(Data)
            instance.AppliedJobFailurecallBack(Data)
            instance.getJobseekerFullNameSuccesscallBacks(ResponceApi)
            let btnSearchBar = exampleBlockA.findWhere((node) => node.prop('testID') === 'SearchBar');
            btnSearchBar.simulate('input')
            btnSearchBar.renderProp("onChangeText")(instance.searchFilterFunction() ) 
            let status = "color"
            instance.getStatusColor(status)  
            instance.flatListData()
            
        });

    then('I can select the button with with out errors', () => {
      let RecruiterNotifications = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "RecruiterNotifications"
      );
      RecruiterNotifications.simulate("press");
    });

    then('I can leave the screen with out errors', () => {
      instance.searchFilterFunction("test");
      instance.componentWillUnmount()
      expect(exampleBlockA).toBeTruthy();
    });
  });
});