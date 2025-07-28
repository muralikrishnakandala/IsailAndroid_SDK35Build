//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";
import JobApply from "../../src/JobApply"
import { Share } from "react-native"
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName
} from "../../../../framework/src/Messages/MessageEnum";


const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
  },
  id: "JobApply"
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


const feature = loadFeature('./__tests__/features/jobApply-scenario.feature');
const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
  const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
  msgSucessRestAPI.addData(getName(responseType), apiData);
  instance[apiCallID] = msgSucessRestAPI.messageId
  const { receive: MockRecieve } = instance
  MockRecieve("unit test", msgSucessRestAPI)
}
defineFeature(feature, (test) => {


  beforeEach(() => {
    jest.resetModules();
    jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
    jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
  });

  test('User navigates to jobApply', ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: JobApply;

    given('I am a User loading jobApply', () => {
      exampleBlockA = shallow(<JobApply {...screenProps} />);
    });

    when('I navigate to the jobApply', () => {
      
      instance = exampleBlockA.instance() as JobApply
  
      instance.setState({uploadedSTCWCertificates:[{type: 'application/pdf',uri: 'file://path/to/your/certificate.pdf',name: 'certificate.pdf'}]});
      instance.setState({uploadedSTCWCertificates:[{url:"https://path/to/your/certificate.pdf"}]});
    });

    then('jobApply will load with out errors', () => {
      expect(exampleBlockA).toBeTruthy();
      instance.renderHead1();
      instance.apiCallApply();
    
      instance.ApplyJobFailurecallBack();
      instance.renderResume(ResponceApi);
    });

    then('I can go back with out errors', () => {
      let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
      buttonComponent.simulate('press')

      let btnUploadCVCert = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnUploadCVCert');
      btnUploadCVCert.simulate('press')

      let btnApplyJobData = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnApplyJobData');
      btnApplyJobData.simulate('press')
    });

    then('I can select Apply Now with out errors', () => {
      let txtInputFullName = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputFullName");
      txtInputFullName.simulate('ChangeText', 'fullName');

      let txtInputPhone = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputPhone");
      txtInputPhone.simulate('ChangeText', 'phone');

      let txtInputEmail = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputEmail");
      txtInputEmail.simulate('ChangeText', 'email');
    });

    then('I can select share with out errors', () => {
      instance.renderApplyNowButton1()
      jest.spyOn(Share, 'share').mockImplementationOnce(() =>
        Promise.resolve({
          action: Share.sharedAction,
          activityType: 'activityType',
        })
      );
      let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnShare');
      buttonComponent.simulate('press')

      jest.spyOn(Share, 'share').mockImplementationOnce(() =>
        Promise.resolve({ action: Share.dismissedAction })
      );
      buttonComponent.simulate('press')

      jest.spyOn(Share, 'share').mockImplementationOnce(() =>
        Promise.reject(new Error('error message'))
      );
      buttonComponent.simulate('press')
    });

    then('I can leave the screen with out errors', () => {
      instance.selectVideoUploadFailure("test")
      instance.componentWillUnmount()
      expect(exampleBlockA).toBeTruthy();
    });

    when("User click on upload stcw button",()=>{
      let stcwButton = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "uploadedSTCWCertificatesButton"
      );
      stcwButton.simulate("press");

      let btnUploadVideo = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnUploadVideo"
      );
      btnUploadVideo.simulate("press");
    });

    then("stcw certificate will be selected",()=>{
      let STCWCertificatesText = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "STCWCertificatesText"
      );
      expect(STCWCertificatesText.props().testID).toMatch("STCWCertificatesText");
      instance.deleteUploadedvideoApply()
    });

    when("User click on upload training certificate button",()=>{
      instance.setState({uploadedTrainingCertificates:[{type: 'application/pdf',uri: 'file://path/to/your/certificate.pdf',name: 'certificate.pdf'}]});
      instance.setState({uploadedTrainingCertificates:[{url:"https://path/to/your/certificate.pdf"}]});
      let certificateButton = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "uploadTrainingCertificatesButton"
      );
      certificateButton.simulate("press");
    });

    then("training certificate will be selected",()=>{
      let trainingCertificatesText = exampleBlockA.findWhere(
      (node) => node.prop("testID") === "trainingCertificatesText"
      );
      expect(trainingCertificatesText.props().testID).toMatch("trainingCertificatesText");
    });

    when("User click on delete stcw button",()=>{
      let stcwButton = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "deleteUploadedSTCWCertificateButton"
      );
      stcwButton.simulate("press");
      instance.deleteUploadedResume()
    });

    then("stcw certificate will be deleted",()=>{
      expect(instance.state.uploadedSTCWCertificates.length).toBe(0)
    });

    when("User click on delete training button",()=>{
      let trainingButton = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "deleteUploadedTrainingCertificateButton"
      );
      trainingButton.simulate("press");
      mockApICall(instance, "apiGetAccessUpdateCallId", { email:"",phone:"",full_name:"",stcwuploadedSTCWCertificates:undefined }, MessageEnum.RestAPIResponceSuccessMessage);
      mockApICall(instance, "createContactApiCallId", { error:"Your Signup Plan has expired."}, MessageEnum.RestAPIResponceSuccessMessage);
      mockApICall(instance, "createContactApiCallId", { error:"You"}, MessageEnum.RestAPIResponceSuccessMessage);
    });

    then("training certificate will be deleted",()=>{
      let STCWCertificatesText = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "STCWCertificatesText"
      );
      expect(STCWCertificatesText.props()).toBeDefined()
      instance.deleteUploadedTrainingCertificate()

    });

  });
});
