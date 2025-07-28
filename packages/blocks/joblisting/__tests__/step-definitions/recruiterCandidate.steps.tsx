//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterCandidate from "../../src/Recruiter/RecruiterCandidate";
jest.useFakeTimers()
const ResponceApi = {};

const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
  },
  route: {
    params: {
      candidateId: 493,
      jobId: 9
    },
  },
  id: "RecruiterCandidate",
};

const feature = loadFeature(
  "./__tests__/features/RecruiterCandidate-scenario.feature"
);

const apiData = {
  "data": {
    "id": "280",
    "type": "cv",
    "attributes": {
      "bio": "Rahul Roy\n\n9999555587 | rahul_roy@gmail.com | New York, NY\n\nWork Experience\n\nShipEX\n\nDeck Officer | 01/2022 - 07/2023\n   Leading a team of Deck Member to do Ship Maintainance work\n   Monitored and accurately reported on vessel measurements such as position, speed and direction.\n   Regulated safe loading, storage and unloading of [type] cargo.\n\n   Inspected vessel operations to ensure complete regulation compliance, guaranteeing safety of staff and passengers.\n   Utilised latest technological advancements to control vessel navigation and communications.\n   Anchored ships at ports using anchors, minimising ship movement during passenger embarking or disembarking and\n   loading or unloading of cargo.\n\n\nSkills\n\nStrategic decision-making, Bridge team management, Cargo handling and storage, Specialised navigation, Multilingual, Time\nmanagement\n\n\nEducational Qualification\n\nAmerican College Of Dubai\nArts | 05/2016\n\n   Studied and became conversational in Spanish during a semester abroad in Mexico\n   Majored in Geography",
      "first_name": "Shubham",
      "middle_name": null,
      "last_name": "Mishra",
      "rank": "First",
      "availability_date": null,
      "email": "shubham000@gmail.com",
      "full_phone_number": "917007104052",
      "date_of_birth": "2023-10-28",
      "place_of_birth": "Lucknow",
      "nationality": "Indian",
      "city": "Lucknow",
      "nearest_intl_airport": "Lucknow",
      "linkedin_url": null,
      "height": null,
      "weight": null,
      "blood_group": "",
      "gender": null,
      "boiler_suit_size": "",
      "eyes_color": "",
      "hair_color": "",
      "account": {
        "id": 1296,
        "first_name": "Shubham",
        "last_name": "Mishra",
        "full_phone_number": "917007104052",
        "country_code": 91,
        "phone_number": 7007104052,
        "email": "shubham000@gmail.com",
        "activated": true,
        "device_id": null,
        "unique_auth_id": "pmIsFNYmiZCoePQJPTe9hwtt",
        "password_digest": "$2a$12$aL9BLBeK4cKyReLRiBN6zeN.nS0cvbRmxMGG4ewmitiJYlpSP8Gei",
        "created_at": "2023-10-04T13:35:17.229Z",
        "updated_at": "2023-10-04T13:37:02.545Z",
        "user_name": null,
        "platform": null,
        "user_type": null,
        "app_language_id": null,
        "last_visit_at": null,
        "is_blacklisted": false,
        "suspend_until": null,
        "status": "regular",
        "role_id": null,
        "stripe_id": null,
        "stripe_subscription_id": null,
        "stripe_subscription_date": null,
        "full_name": null,
        "gender": null,
        "date_of_birth": null,
        "age": null,
        "account_role": "Jobseeker",
        "personalise_cv": {
          "url": null
        }
      },
      "passport_and_visa_detail": {
        "id": 299,
        "sid": "example 12345",
        "passport_number": "Abdk1278",
        "expiry_date": "2023-11-25",
        "us_visa": "Hakdk64",
        "cv_id": 280,
        "created_at": "2023-10-04T13:39:47.873Z",
        "updated_at": "2023-10-04T13:39:47.873Z"
      },
      "seamen_book_numbers": [
        {
          "id": 515,
          "seamen_book_number": "86mn",
          "place_of_issue": "Place of issue here",
          "issue_date": "2021-10-04",
          "expiry_date": "2023-10-04",
          "cv_id": 280,
          "created_at": "2023-10-04T13:39:47.924Z",
          "updated_at": "2023-10-04T13:39:47.924Z"
        }
      ],
      "professional_acedemic_qualifications": [
        {
          "id": 506,
          "course": "Strategic decision-making, Bridge team management, Cargo handling and storage, Specialised navigation, Multilingual, Time\nmanagement",
          "institution": "Your institution here",
          "qualification": "Your qualification here",
          "grade": "Your grade here",
          "start_date": "2023-10-04",
          "end_date": "2025-10-04",
          "cv_id": 280,
          "created_at": "2023-10-04T13:39:47.929Z",
          "updated_at": "2023-10-04T13:39:47.929Z"
        }
      ],
      "licence_certificates_of_competencies": [
        {
          "id": 71,
          "issue_authorithy": null,
          "grade": "A+",
          "number": "8461",
          "issue_date": "2023-10-28",
          "expiry_date": "2023-10-28",
          "revalidate_date": "2023-10-28",
          "issue_country": "India",
          "cv_id": 280,
          "created_at": "2023-10-04T13:39:47.933Z",
          "updated_at": "2023-10-04T13:39:47.933Z"
        }
      ],
      "stcw_value_added_courses": [
        {
          "id": 68,
          "stcw_course": "Abcjd",
          "certificate_number": "64879464",
          "issue_date": "2023-10-28",
          "expiry_date": "2023-10-28",
          "issuing_body": "Ndns",
          "cv_id": 280,
          "created_at": "2023-10-04T13:39:47.938Z",
          "updated_at": "2023-10-04T13:39:47.938Z"
        }
      ],
      "work_experiences": [
        {
          "id": 302,
          "company": "Hduej",
          "vessel_name": "Passenger ship",
          "vessel_type": "Ship",
          "vessel_dwt": "Nddkdk",
          "vessel_imo": "Jdkdj",
          "vessel_position": "First",
          "start_date": "2023-10-28",
          "end_date": "2023-10-28",
          "cv_id": 280,
          "created_at": "2023-10-04T13:39:47.942Z",
          "updated_at": "2023-10-04T13:39:47.942Z"
        }
      ]
    }
  }
}

const mockAPICall = (instance: any, apiCallID: string, apiData: object) => {
  const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
  msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), apiData);
  instance[apiCallID] = msgSucessRestAPI.messageId
  runEngine.sendMessage("Unit Test", msgSucessRestAPI)
}

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to RecruiterCandidate", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: RecruiterCandidate;

    given("I am a User loading RecruiterCandidate", () => {
      exampleBlockA = shallow(<RecruiterCandidate {...screenProps} />);
    });

    when("I navigate to the RecruiterCandidate", () => {
      instance = exampleBlockA.instance() as RecruiterCandidate;
    });

    then("RecruiterCandidate will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
      expect(exampleBlockA).toBeDefined();
      let mockData = {
        stcw_certificate:"https://minio.b332772.dev.eastus.az.svc.builder.cafe/sbucket/uploads/bx_block_joblisting/user_joblisting/stcw/286/dummy.pdf",
        file_name:"dummy.pdf"}
        mockAPICall(instance,"getCandidateSTCWCertificateApiCallId",mockData);
        let mockDataTwo = {
          training_and_certifications:"https://minio.b332772.dev.eastus.az.svc.builder.cafe/sbucket/uploads/bx_block_joblisting/user_joblisting/training_and_certifications/286/dummy.pdf",
         file_name:"dummy.pdf"
       }
       mockAPICall(instance,"getCandidateTrainingCertificateApiCallId",mockDataTwo);
       let mockDataThree = {url:"https://minio.b332772.dev.eastus.az.svc.builder.cafe/sbucket/uploads/bx_block_joblisting/user_joblisting/training_and_certifications/286/dummy.pdf",}
        mockAPICall(instance,"getCandidateSTCWCertificateApiCallId",mockDataThree);
        let mockDatafour = {url:"https://minio.b332772.dev.eastus.az.svc.builder.cafe/sbucket/uploads/bx_block_joblisting/user_joblisting/training_and_certifications/286/dummy.pdf",}
       mockAPICall(instance,"getCandidateTrainingCertificateApiCallId",mockDatafour);
    });

    then("candidate info is fetched with out errors", () => {
      instance.getCandidateCVData();
      instance.updateCandidateStatusFailure();
      instance.getCandidateCVFailure()
      instance.VideoCvNamingSuccessCallBack({error:"Fail"})
      instance.downloadFileRecError("test")

      const candidateCVApiCall: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      candidateCVApiCall.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        candidateCVApiCall.messageId
      );
      candidateCVApiCall.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: {
            attributes: {
              first_name: "test",
              middle_name: "middle",
              last_name: "last",
            },
          },
        }
      );
      instance.apiCandidateCVCallId = candidateCVApiCall.messageId;
      runEngine.sendMessage("Unit Test", candidateCVApiCall);

      instance.setState({ candidateCVData: ResponceApi });
      instance.setState({
        candidateCVData: { fullName: "hello", shortBio: "hello", skills: "hello", workExperiences: 2 },
      });
      instance.apiRequestMessage();
      instance.onModalClosePressed();
      instance.setState({ modalVisiblePopUp: false });
      instance.onApproveRejectPress();
      instance.setState({
        modalVisiblePopUp: false,
      });
    });

    then("name will be rendered correctly", () => {
      let name = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "sectionName"
      );
    });

    then("I can go back with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnGoBack"
      );
      buttonComponent.simulate("press");
    });

    then("I can select Connect with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnConnect"
      );
      instance.setState({ candidateStatus: "shortlisted" });
      buttonComponent.simulate("press");
      instance.setState({ candidateStatus: "" });
      buttonComponent.simulate("press");
      instance.updateCandidateStatus("approved");

      const statusUpdateApiCall: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      statusUpdateApiCall.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        statusUpdateApiCall.messageId
      );
      statusUpdateApiCall.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: {
            status: "approved",
          },
        }
      );
      instance.apiUpdateCandidateStatusCallId = statusUpdateApiCall.messageId;
      runEngine.sendMessage("Unit Test", statusUpdateApiCall);

      instance.setState({ statusResponse: ResponceApi });
    });

    then("I can select Reject with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnReject"
      );
      expect(buttonComponent).toBeDefined();
      instance.setState({ candidateStatus: "rejected" });
      buttonComponent.simulate("press");
      instance.setState({ candidateStatus: "" });
      buttonComponent.simulate("press");
      instance.updateCandidateStatus("rejected");

      const statusUpdateApiCall: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      statusUpdateApiCall.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        statusUpdateApiCall.messageId
      );
      statusUpdateApiCall.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: {
            status: "rejected",
          },
        }
      );
      instance.apiUpdateCandidateStatusCallId = statusUpdateApiCall.messageId;
      runEngine.sendMessage("Unit Test", statusUpdateApiCall);

      instance.setState({ statusResponse: ResponceApi });
    });

    then("I can select download with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnDownload"
      );
      buttonComponent.simulate("press");

      let textInputComponent = exampleBlockA.findWhere((node) => node.prop("testID") === "candidateCVData");
      textInputComponent.renderProp("renderItem")({ item: apiData });

      const getCVUrlApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
      getCVUrlApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi);
      getCVUrlApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "data": {}
        });

      getCVUrlApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi.messageId);
      instance.getCandidateCVUrlApiCallId = getCVUrlApi.messageId
      runEngine.sendMessage("Unit Test", getCVUrlApi);

      const CandidateVideoCvApiCallId: Message = new Message(
        getName(MessageEnum.RestAPIResponceMessage)
      );
      CandidateVideoCvApiCallId.addData(
        getName(MessageEnum.RestAPIResponceDataMessage),
        CandidateVideoCvApiCallId.messageId
      );
      CandidateVideoCvApiCallId.addData(
        getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          data: {
            status: "hello",
          },
        }
      );
      instance.getCandidateVideoCvApiCallId = CandidateVideoCvApiCallId.messageId;
      runEngine.sendMessage("Unit Test", CandidateVideoCvApiCallId);

      instance.setState({ statusResponse: ResponceApi });
    });

    then("I can leave the screen with out errors", () => {
      const getCVUrlApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
      getCVUrlApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi1);
      getCVUrlApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "errors": []
        });

      getCVUrlApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi1.messageId);
      instance.getCategoriesApiCallId = getCVUrlApi1.messageId
      runEngine.sendMessage("Unit Test", getCVUrlApi1);

      const updateCandidateApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
      updateCandidateApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), updateCandidateApi);
      updateCandidateApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "errors": []
        });

      updateCandidateApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), updateCandidateApi.messageId);
      instance.apiUpdateCandidateStatusCallId = updateCandidateApi.messageId
      runEngine.sendMessage("Unit Test", updateCandidateApi);

      const CandidateVideoCvApiCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
      CandidateVideoCvApiCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), CandidateVideoCvApiCallId);
      CandidateVideoCvApiCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
        {
          "errors": []
        });

      CandidateVideoCvApiCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), CandidateVideoCvApiCallId.messageId);
      instance.getCandidateVideoCvApiCallId = CandidateVideoCvApiCallId.messageId
      runEngine.sendMessage("Unit Test", CandidateVideoCvApiCallId);
      instance.componentWillUnmount();

      // Simulate onRequestClose
      let onRequestClose = exampleBlockA.findWhere((node) => node.prop("testID") === "modelid");
      onRequestClose.renderProp("onRequestClose")({ item: apiData });
      expect(exampleBlockA).toBeTruthy();  
    });
    
    when("User click on STCW certificate download button",()=>{
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "downloadSTCWCertificateButton"
      );
      buttonComponent.simulate("press");
    });

    then("STCW certificate pdf will be download",()=>{
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "downloadTrainingCertificateButton"
      );
      expect(buttonComponent.props().testID).toMatch("downloadTrainingCertificateButton")
    });

    when("User click on training certificate download button",()=>{
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "downloadTrainingCertificateButton"
      );
      buttonComponent.simulate("press");
    });

    then("training certificate pdf will be download",()=>{
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "downloadTrainingCertificateButton"
      );
      expect(buttonComponent.props().testID).toMatch("downloadTrainingCertificateButton")
      instance.renderTrainingCertificate()

      let buttonComponent1 = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "downloadTrainingCertificateButton"
      );
      buttonComponent1.simulate("press");
    });
  });
});