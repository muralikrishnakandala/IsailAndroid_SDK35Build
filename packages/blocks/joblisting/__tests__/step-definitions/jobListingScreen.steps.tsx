//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import JobListingScreen from "../../src/jobListingScreen";

const joblist = { "joblistings": { "data": [{ "id": "199", "type": "joblisting", "attributes": { "job_title": "React native hello", "position_location": "Mohali", "salary_range": 865549, "duration_of_position": "Imidiate", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Development", "location": "Mohali", "starting_condition": "15/12/2023", "job_description": "Need a senior developer", "responsibilities": "Requirement for react native dev", "required_certifications": ["Requirement for react native dev"], "positions": ["Quality"], "created_at": "2023-10-03T10:59:04.907Z", "updated_at": "2023-10-03T11:14:56.760Z", "categories": [{ "name": "Onshore", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "203", "type": "joblisting", "attributes": { "job_title": "Designer", "position_location": "abc", "salary_range": 47000, "duration_of_position": "Temporary", "months_on_board": 3, "months_off_board": null, "industry": "abcd", "vessel_type": "Passenger Ship", "location": "Delhi", "starting_condition": "10/10/2023", "job_description": "Description", "responsibilities": "responsibility", "required_certifications": ["abc", "123"], "positions": ["Senior Level"], "created_at": "2023-10-04T10:47:35.454Z", "updated_at": "2023-10-04T10:47:35.454Z", "categories": [{ "name": "Offshore", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "207", "type": "joblisting", "attributes": { "job_title": "Prime Minister of India", "position_location": "India", "salary_range": 49000, "duration_of_position": "8", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "India government", "location": "India", "starting_condition": "25/11/2023", "job_description": "Only Hindustani", "responsibilities": "dil se indian", "required_certifications": ["12 Months"], "positions": ["Quality"], "created_at": "2023-10-05T06:03:28.564Z", "updated_at": "2023-10-05T06:03:28.564Z", "categories": [{ "name": "Misc", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "213", "type": "joblisting", "attributes": { "job_title": "Engineer ", "position_location": "India", "salary_range": 5858, "duration_of_position": "6", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Aircraft ", "location": "india", "starting_condition": "28/10/2023", "job_description": "The data is populated ", "responsibilities": "Data are implemented and implementation ", "required_certifications": ["12 Months"], "positions": ["Quality"], "created_at": "2023-10-05T09:33:27.617Z", "updated_at": "2023-10-05T09:33:27.617Z", "categories": [{ "name": "Onshore", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "176", "type": "joblisting", "attributes": { "job_title": "Salesforce tester", "position_location": "Mumbai", "salary_range": 525236445, "duration_of_position": "9 months", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Destroyer", "location": "Mumbai", "starting_condition": "25/09/2023", "job_description": "The test is for testing the Salesforce appDescriptive writing calls for close attention to factual and sensory details: show, don't tell. Whether your subject is as small as a strawberry or as large as a fruit farm, you should begin by observing your subject closely. Examine it with all five senses, and write down any details and descriptions that come to mind", "responsibilities": "Salesforce, testing tools", "required_certifications": ["Salesforce, testing toolsDescriptive writing calls for close attention to factual and sensory details: show, don't tell. Whether your subject is as small as a strawberry or as large as a fruit farm, you should begin by observing your subject closely. Examine it with all five senses, and write down any details and descriptions that come to mind"], "positions": ["Salesforce tester"], "created_at": "2023-09-12T17:11:34.597Z", "updated_at": "2023-09-12T17:21:45.130Z", "categories": [{ "name": "Marine", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "218", "type": "joblisting", "attributes": { "job_title": "Marine", "position_location": "India", "salary_range": 58, "duration_of_position": "13", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Cruship", "location": "Mumbai", "starting_condition": "27/10/2023", "job_description": "The", "responsibilities": "Vessel", "required_certifications": ["12 Months"], "positions": ["Quality"], "created_at": "2023-10-06T08:40:37.954Z", "updated_at": "2023-10-06T08:40:37.954Z", "categories": [{ "name": "Onshore", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "188", "type": "joblisting", "attributes": { "job_title": "Test automobile job", "position_location": "India", "salary_range": 52000, "duration_of_position": "9 months ", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Cruise ship", "location": "Dubai", "starting_condition": "27/09/2023", "job_description": "Testing purpose", "responsibilities": "Testing purpose", "required_certifications": ["12 Months"], "positions": ["Quality"], "created_at": "2023-09-21T17:26:42.960Z", "updated_at": "2023-09-21T17:26:42.960Z", "categories": [{ "name": "Onshore", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "217", "type": "joblisting", "attributes": { "job_title": "Salesforce manual 6oct", "position_location": "Muscat", "salary_range": 30000, "duration_of_position": "15", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Aircraft Carrier", "location": "Dubai", "starting_condition": "30/10/2023", "job_description": "Manual skills", "responsibilities": "Agile skills", "required_certifications": ["Agile skills"], "positions": ["Quality"], "created_at": "2023-10-06T08:40:08.200Z", "updated_at": "2023-10-06T08:49:43.825Z", "categories": [{ "name": "Onshore", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "192", "type": "joblisting", "attributes": { "job_title": "jenen", "position_location": "India", "salary_range": 9494, "duration_of_position": "ysjsjs", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "jsnsjs", "location": "hsjsbs", "starting_condition": "30/09/2023", "job_description": "hdbsbs", "responsibilities": "wbnsnsnsjsisiqk", "required_certifications": ["12 Months"], "positions": ["Quality"], "created_at": "2023-09-22T08:45:23.320Z", "updated_at": "2023-09-22T08:45:23.320Z", "categories": [{ "name": "Marine", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }, { "id": "200", "type": "joblisting", "attributes": { "job_title": "Hello brother", "position_location": "India", "salary_range": 956595, "duration_of_position": "6", "months_on_board": 12, "months_off_board": null, "industry": "Software", "vessel_type": "Abcdef", "location": "Hello world", "starting_condition": "20/10/2023", "job_description": "Hello job", "responsibilities": "Hello job", "required_certifications": ["12 Months"], "positions": ["Quality"], "created_at": "2023-10-04T05:54:43.840Z", "updated_at": "2023-10-04T05:54:43.840Z", "categories": [{ "name": "Oil-Rig", "sub_categories": [] }], "job_status": { "job_status": "Not applied" } } }] }, "advertisements": { "data": [{ "id": "1", "type": "advertisement", "attributes": { "name": "1st Advertisement", "description": "Description 1", "plan_id": null, "duration": null, "advertisement_for": null, "status": null, "seller_account_id": null, "start_at": null, "expire_at": null, "ads_count": 10, "jobs_count": 100, "account_id": 567, "joblisting": { "id": 203, "job_title": "Designer", "position_location": "abc", "positions": ["Senior Level"], "salary_range": 47000, "duration_of_position": "Temporary", "months_on_board": 3, "months_off_board": null, "industry": "abcd", "vessel_type": "Passenger Ship", "location": "Delhi", "starting_condition": "10/10/2023", "job_description": "Description", "responsibilities": "responsibility", "required_certifications": ["abc", "123"], "created_at": "2023-10-04T10:47:35.454Z", "updated_at": "2023-10-04T10:47:35.454Z", "account_id": 567 }, "banner": { "name": "banner", "record": { "id": 1, "name": "1st Advertisement", "description": "Description 1", "plan_id": null, "duration": null, "advertisement_for": null, "status": null, "seller_account_id": null, "start_at": null, "expire_at": null, "ads_count": 10, "jobs_count": 100, "account_id": 567, "joblisting_id": 203, "views": 89 } } } }] }, "meta": { "total_records": 37, "total_pages": 4 } }

const screenProps = {
    navigation: {
        addListener: (eventName, callback) => {
            callback();
        },
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "JobListingScreen"
}
const mockNavigate = jest.fn();

const AdsData = {
    data: [
        {
            "id": "1",
            type: "advertisement",
            attributes: {
                "plan_id": null,
                "status": null,
                "start_at": null,
                "expire_at": null,
                "ads_count": 0,
                "jobs_count": 0,
                "clicked_count": 3,
                "views": 78,
                "month_wise_clicked_counts": {
                    "2024": {
                        "May": 0,
                        "July": 0,
                        "June": 0,
                        "April": 3,
                        "March": 0,
                        "August": 0,
                        "January": 0,
                        "October": 0,
                        "December": 0,
                        "February": 0,
                        "November": 0,
                        "September": 0
                    }
                },
                "month_wise_viewed_counts": {
                    "2024": {
                        "May": 0,
                        "July": 0,
                        "June": 0,
                        "April": 78,
                        "March": 0,
                        "August": 0,
                        "January": 0,
                        "October": 0,
                        "December": 0,
                        "February": 0,
                        "November": 0,
                        "September": 0
                    }
                },
                joblisting: {
                    "id": 2,
                    "job_title": "Able Bodied Seaman",
                    "position_location": null,
                    "positions": [
                        "Contractual"
                    ],
                    "salary_range": 55555555555,
                    "duration_of_position": "9",
                    "months_on_board": null,
                    "months_off_board": null,
                    "open_position": null,
                    "vessel_type": "ASPHALT / BITUMEN Tanker",
                    "location": "mmmm",
                    "starting_condition": "30/04/2024",
                    "job_description": "<p>mmm</p>",
                    "responsibilities": "<p>mmm</p>",
                    "required_certifications": null,
                    "created_at": "2024-04-06T08:30:48.723Z",
                    "updated_at": "2024-04-06T08:30:48.723Z",
                    "account_id": 7,
                    "recruiter_name": "mmmm mmm",
                    "promoted": false,
                    "promoted_at": null,
                    "currency": "AZN-₼"
                },
                "banner": {
                    "name": "banner",
                    "record": {
                        "id": 1,
                        "name": null,
                        "description": null,
                        "plan_id": null,
                        "duration": null,
                        "advertisement_for": null,
                        "status": null,
                        "seller_account_id": null,
                        "start_at": null,
                        "expire_at": null,
                        "ads_count": 0,
                        "jobs_count": 0,
                        "account_id": 7,
                        "joblisting_id": 2,
                        "views": 78,
                        "clicked_count": 3,
                        "month_wise_clicked_counts": {
                            "2024": {
                                "May": 0,
                                "July": 0,
                                "June": 0,
                                "April": 3,
                                "March": 0,
                                "August": 0,
                                "January": 0,
                                "October": 0,
                                "December": 0,
                                "February": 0,
                                "November": 0,
                                "September": 0
                            }
                        },
                        "month_wise_viewed_counts": {
                            "2024": {
                                "May": 0,
                                "July": 0,
                                "June": 0,
                                "April": 78,
                                "March": 0,
                                "August": 0,
                                "January": 0,
                                "October": 0,
                                "December": 0,
                                "February": 0,
                                "November": 0,
                                "September": 0
                            }
                        },
                        "created_at": "2024-04-06T08:33:06.606Z"
                    }
                }
            }
        }
    ]
}
const AdsError = {
    error: { errors:["No Ads listed yet"]}
}

const feature = loadFeature('./__tests__/features/jobListingScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to JobListingScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobListingScreen;
        given('I am a User loading JobListingScreen', () => {
            exampleBlockA = shallow(<JobListingScreen {...screenProps} />);
        });

        when('I navigate to the JobListingScreen', () => {
            instance = exampleBlockA.instance() as JobListingScreen
        });

        then('JobListingScreen will load with out errors', () => {
            instance.renderSeparator();
            expect(exampleBlockA).toBeTruthy();
        });

        then('Load more works with out errors', () => {
            let JobseekerNotification = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "JobseekerNotification"
            );
            JobseekerNotification.simulate("press");

            const loadMoreApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            loadMoreApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), loadMoreApi.messageId);
            loadMoreApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), joblist);
            instance.apiGetMoreData = loadMoreApi.messageId
            runEngine.sendMessage("Unit Test", loadMoreApi)
        });


        then('Job list renders with out errors', () => {
            const loadMoreApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            loadMoreApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), loadMoreApi.messageId);
            loadMoreApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), joblist);
            instance.apiGetAccessUpdateCallId = loadMoreApi.messageId
            runEngine.sendMessage("Unit Test", loadMoreApi)
        });

        then('Error ocures while getting job list', () => {
            const loadMoreApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            loadMoreApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), loadMoreApi.messageId);
            loadMoreApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), { errors: [] });
            instance.apiGetAccessUpdateCallId = loadMoreApi.messageId
            runEngine.sendMessage("Unit Test", loadMoreApi)
        });

        then('I can select the button with with out errors', () => {
            instance.receive()
            instance.UpdateDataSuccesscallBack(joblist)
            instance.UpdateDataFailurecallBack()
            let btnFlatlist1 = exampleBlockA.findWhere((node) => node.prop("testID") === "btnFlatlist");
            btnFlatlist1.simulate('endReached');
            btnFlatlist1.props.ListEmptyComponent();

            let btnSearchBar = exampleBlockA.findWhere((node) => node.prop('testID') === 'SearchBar');
            btnSearchBar.simulate('input')
            btnSearchBar.renderProp("onChangeText")(instance.searchFilterFunction())
            const text = "engineer"
            instance.searchFilterFunction(text)
            instance.setState({ search: text })
            instance.setState({ isFetching: true });
            instance.apiCall();
            instance.jobListingData()
            instance.renderListEmpty()
            instance.renderListEmptyHorizontal()

            const loadAdsApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            loadAdsApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), loadAdsApi.messageId);
            loadAdsApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), AdsData);
            instance.apiJobseekerGetAdvertisementCallId = loadAdsApi.messageId
            runEngine.sendMessage("Unit Test", loadAdsApi)
        });

        then('I can leave the screen with out errors', () => {
            instance.loadMoreJobFailCallBack("test")
            instance.componentWillUnmount()
            instance.JobseekerGetAdvertisementSuccessCallBack(AdsData)
            instance.JobseekerGetAdvertisementFailCallBack(AdsError)
            expect(exampleBlockA).toBeTruthy();
        });
    });
});