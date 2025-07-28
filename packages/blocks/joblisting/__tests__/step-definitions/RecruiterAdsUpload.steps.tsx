//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper, mount } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterAdsUpload from "../../src/Recruiter/RecruiterAdsUpload";
import { ActivityIndicator, Text } from 'react-native';
let mockalert:any
const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "RecruiterAdsUpload"
}

const PostApiData = {
    "data": {
        "id": "14",
        "type": "advertisement",
        "attributes": {
            "name": "1st Advertisement",
            "description": "Description 1",
            "plan_id": null,
            "duration": null,
            "advertisement_for": null,
            "status": null,
            "seller_account_id": null,
            "start_at": null,
            "expire_at": null,
            "ads_count": 4,
            "jobs_count": 100,
            "account_id": 986,
            "joblisting": {
                "id": 255,
                "job_title": "Engineer QA1",
                "position_location": "Ind",
                "positions": [
                    "Quality"
                ],
                "salary_range": 253,
                "duration_of_position": "5",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruship QA 1",
                "location": "Ind",
                "starting_condition": "29/11/2023",
                "job_description": "QA 1",
                "responsibilities": "QA",
                "required_certifications": [
                    "QA 1"
                ],
                "created_at": "2023-11-24T07:23:16.009Z",
                "updated_at": "2023-11-24T07:26:21.448Z",
                "account_id": 986,
                "recruiter_name": "Shubham"
            },
            "banner": {
                "name": "banner",
                "record": {
                    "id": 14,
                    "name": "1st Advertisement",
                    "description": "Description 1",
                    "plan_id": null,
                    "duration": null,
                    "advertisement_for": null,
                    "status": null,
                    "seller_account_id": null,
                    "start_at": null,
                    "expire_at": null,
                    "ads_count": 4,
                    "jobs_count": 100,
                    "account_id": 986,
                    "joblisting_id": 255,
                    "views": 0
                }
            }
        }
    }
}

const RecuiterListTitle = {
    "data": [
        {
            "id": "255",
            "type": "joblisting",
            "attributes": {
                "job_title": "Engineer QA1",
                "position_location": "Ind",
                "salary_range": 253,
                "duration_of_position": "5",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruship QA 1",
                "location": "Ind",
                "starting_condition": "29/11/2023",
                "job_description": "QA 1",
                "responsibilities": "QA",
                "required_certifications": [
                    "QA 1"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-24T07:23:16.009Z",
                "updated_at": "2023-11-24T07:26:21.448Z",
                "categories": [
                    {
                        "name": "Oil-Rig",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        },
        {
            "id": "250",
            "type": "joblisting",
            "attributes": {
                "job_title": "Developers",
                "position_location": "india",
                "salary_range": 47000,
                "duration_of_position": "8",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "passenger ship",
                "location": "india",
                "starting_condition": "27/11/2023",
                "job_description": "software work",
                "responsibilities": "basic",
                "required_certifications": [
                    "basic11"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-23T11:43:30.463Z",
                "updated_at": "2023-11-24T14:27:05.178Z",
                "categories": [
                    {
                        "name": "Oil-Rig",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        },
        {
            "id": "251",
            "type": "joblisting",
            "attributes": {
                "job_title": "Marine Cook",
                "position_location": "India",
                "salary_range": 12000,
                "duration_of_position": "10",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruise",
                "location": "Dubai",
                "starting_condition": "30/11/2023",
                "job_description": "Test",
                "responsibilities": "Test",
                "required_certifications": [
                    "12 Months"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-23T12:56:59.436Z",
                "updated_at": "2023-11-23T12:56:59.436Z",
                "categories": [
                    {
                        "name": "Offshore",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        },
        {
            "id": "256",
            "type": "joblisting",
            "attributes": {
                "job_title": "Test545",
                "position_location": "Dubai",
                "salary_range": 45666,
                "duration_of_position": "6",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruise",
                "location": "Dubai",
                "starting_condition": "18/01/2024",
                "job_description": "Job Des123",
                "responsibilities": "Requirement123",
                "required_certifications": [
                    "Requirement123"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-24T07:36:27.940Z",
                "updated_at": "2023-11-24T07:37:57.527Z",
                "categories": [
                    {
                        "name": "Onshore",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        },
        {
            "id": "252",
            "type": "joblisting",
            "attributes": {
                "job_title": "Physician",
                "position_location": "India",
                "salary_range": 15000,
                "duration_of_position": "6",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruise",
                "location": "Dubai",
                "starting_condition": "20/12/2023",
                "job_description": "Test",
                "responsibilities": "Test",
                "required_certifications": [
                    "12 Months"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-24T07:13:58.354Z",
                "updated_at": "2023-11-24T07:13:58.354Z",
                "categories": [
                    {
                        "name": "Onshore",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        },
        {
            "id": "253",
            "type": "joblisting",
            "attributes": {
                "job_title": "Engineer QA",
                "position_location": "India",
                "salary_range": 53569,
                "duration_of_position": "8",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruship QA",
                "location": "Mumbai, India",
                "starting_condition": "30/11/2023",
                "job_description": "QA Test the ship of quality ",
                "responsibilities": "Swimming, diving, ",
                "required_certifications": [
                    "12 Months"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-24T07:14:41.188Z",
                "updated_at": "2023-11-24T07:14:41.188Z",
                "categories": [
                    {
                        "name": "Onshore",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        },
        {
            "id": "254",
            "type": "joblisting",
            "attributes": {
                "job_title": "Automation test",
                "position_location": "Dubai",
                "salary_range": 47000,
                "duration_of_position": "8",
                "months_on_board": 12,
                "months_off_board": null,
                "industry": "Software",
                "vessel_type": "Cruise",
                "location": "Dubai",
                "starting_condition": "15/02/2024",
                "job_description": "Test12",
                "responsibilities": "Test",
                "required_certifications": [
                    "Word12"
                ],
                "positions": [
                    "Quality"
                ],
                "created_at": "2023-11-24T07:22:19.847Z",
                "updated_at": "2023-11-24T07:34:52.452Z",
                "categories": [
                    {
                        "name": "Onshore",
                        "sub_categories": []
                    }
                ],
                "job_status": {
                    "job_status": ""
                }
            }
        }
    ]
}
const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
  }
const feature = loadFeature('./__tests__/features/RecruiterAdsUpload-scenario.feature');

defineFeature(feature, (test) => {
    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to RecruiterAdsUpload', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterAdsUpload;

        given('I am a User loading RecruiterAdsUpload', () => {
            exampleBlockA = shallow(<RecruiterAdsUpload {...screenProps} />);
        });

        when('I navigate to the RecruiterAdsUpload', () => {
            instance = exampleBlockA.instance() as RecruiterAdsUpload

        });

        then('RecruiterAdsUpload will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
            instance.renderHeadEditRecUploadAds();
            instance.renderEditCvFormRecUploadAds();
            instance.renderContinueRecUploadJob();
            instance.popUpModelRecUploadJob();
            const responce = {
                id: 1,
                data: 'Api data'
            }
            instance.apiGetIdsSuccesscallBack(responce);
            instance.onUploadAds();
        });

        then('I can go back with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
            let modelid = exampleBlockA.findWhere((node) => node.prop('testID') === 'modelid');
            modelid.simulate('RequestClose', { item: instance.setState({ modalVisibleAds: false }) })
            let itemValue = "listOfPickerItem"
            let PickerId = exampleBlockA.findWhere((node) => node.prop('testID') === 'PickerId');
            PickerId.simulate('ValueChange', { item: instance.setState({ Joblisting_ids: itemValue }) })

            let onUploadAds1 = exampleBlockA.findWhere((node) => node.prop('testID') === 'onUploadAds1');
            onUploadAds1.simulate('press')
            let onUploadAds2 = exampleBlockA.findWhere((node) => node.prop('testID') === 'onUploadAds2');
            onUploadAds2.simulate('press')
        });

        then('I can select Apply Now with out errors', () => {
            instance.makeApiCallRecAdsUpload(RecuiterListTitle);
            instance.setState({ modalVisible: true });
            instance.timeOutFunction(true);
            instance.timeOutNavigationFunction()
            instance.setState({ modalVisible: false })
            let responce = "abc";
            instance.getPostDataSuccesscallBack(responce)
        });

        then('I can select share with out errors', () => {
            instance.setState({ isLoadingText: true })

            const formdata = {
            }

            const apiRequestMessage: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            apiRequestMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                apiRequestMessage.messageId,
            );
            apiRequestMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: formdata,
                    meta: PostApiData
                }
            );
            instance.getPostApiCallId = apiRequestMessage.messageId;
            runEngine.sendMessage("Unit Test", apiRequestMessage);

            const apiGetIdsCallId = new Message(getName(MessageEnum.RestAPIResponceMessage))
            apiGetIdsCallId.addData(getName(MessageEnum.RestAPIResponceDataMessage), apiGetIdsCallId.messageId);
            apiGetIdsCallId.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), RecuiterListTitle);
            instance.apiGetIdsCallId = apiGetIdsCallId.messageId
            runEngine.sendMessage("Unit Test", apiGetIdsCallId)


            exampleBlockA.setState({ isLoadingText: true });
            const touchableOpacity = exampleBlockA.find({ testID: 'onUploadAds1' });
            expect(touchableOpacity.find(ActivityIndicator)).toHaveLength(0);
            expect(touchableOpacity.find(Text)).toHaveLength(1);
        });

        then('I can leave the screen with out errors', () => {
            instance.getUploadAdsButton()
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
        when("i network gets called to post the details and response is not sucessfull",()=>{
            mockalert=jest.spyOn(instance,"showAlert")
             mockApICall(instance, "getPostApiCallId", {error:" no files to upload"}, MessageEnum.RestAPIResponceSuccessMessage);
        });
        when("User select the Joblisting_ids", () => {
            let currentPswrdBtn = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "PickerId"
            );
            currentPswrdBtn.simulate("change", { value: "Able Bodied Seaman" });
        });

        then("Joblisting_ids get selected", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "PickerId"
            );
           // expect(btnSubmitOTP.props().value).toEqual("Able Bodied Seaman");
        });

        when("User click on the Joblisting_ids list", () => {
            exampleBlockA.findWhere((node) => node.prop("testID") === "PickerId"
            ).prop('renderItem')({ lable: "Able Bodied Seaman", value: "Able Bodied Seaman" });
        });

        then("Joblisting_ids list get rendered on the screen", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "PickerId"
            );
           // expect(btnSubmitOTP.props().value).toEqual("Able Bodied Seaman");
        
    
        });
        then("i can see the alert",()=>{
         expect(mockalert).toBeCalledWith( "alert", " no files to upload")
        })
    
    });
});
