//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import AdvertisingPlanScreen from "../../src/Recruiter/AdvertisingPlan"
jest.mock("../../../../framework/src/Utilities", () => {
   return {
       getStorageData: jest.fn(),
       setStorageData: jest.fn(),
       removeStorageData: jest.fn().mockImplementation(() => Promise.resolve(""))
   }
 })
const screenProps = {
   navigation: {
      goBack: jest.fn(),
      navigate: jest.fn(),
      props:jest.fn(),
      addListener: jest.fn((event, callback) => {
         if (event === 'focus') {
            callback(); // Simulate focus event
         }
      })
   },
   id: "AdvertisingPlanScreen",

}

const ArrayPlan = {
   data: [
      {
         id: "22",
         type: "advertisement",
         attributes: {
            name: "demo",
            description: "demo",
            plan_id: null,
            duration: null,
            advertisement_for: null,
            status: null,
            seller_account_id: null,
            start_at: null,
            expire_at: null,
            ads_count: 8,
            jobs_count: 100,
            account_id: 986,
            clicked_count: 0,
            views: 9,
            month_wise_clicked_counts: {
               "2023": {
                  "May": 0,
                  "July": 0,
                  "June": 0,
                  "April": 0,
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
            month_wise_viewed_counts: {
               "2023": {
                  "May": 0,
                  "July": 0,
                  "June": 0,
                  "April": 0,
                  "March": 0,
                  "August": 0,
                  "January": 0,
                  "October": 0,
                  "December": 9,
                  "February": 0,
                  "November": 0,
                  "September": 0
               }
            },
            joblisting: {
               id: 256,
               job_title: "Test545",
               position_location: "Dubai",
               positions: [
                  "Quality"
               ],
               salary_range: 45666,
               duration_of_position: "6",
               months_on_board: 12,
               months_off_board: null,
               industry: "Software",
               vessel_type: "Cruise",
               location: "Dubai",
               starting_condition: "18/01/2024",
               job_description: "Job Des123",
               responsibilities: "Requirement123",
               required_certifications: [
                  "Requirement123"
               ],
               created_at: "2023-11-24T07:36:27.940Z",
               updated_at: "2023-11-24T07:37:57.527Z",
               account_id: 986,
               recruiter_name: "Shubham",
               promoted: false,
               promoted_at: null
            },
            banner: {
               name: "banner",
               record: {
                  id: 22,
                  name: "demo",
                  description: "demo",
                  plan_id: null,
                  duration: null,
                  advertisement_for: null,
                  status: null,
                  seller_account_id: null,
                  start_at: null,
                  expire_at: null,
                  ads_count: 8,
                  jobs_count: 100,
                  account_id: 986,
                  joblisting_id: 256,
                  views: 9,
                  clicked_count: 0,
                  month_wise_clicked_counts: {
                     "2023": {
                        "May": 0,
                        "July": 0,
                        "June": 0,
                        "April": 0,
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
                  month_wise_viewed_counts: {
                     "2023": {
                        "May": 0,
                        "July": 0,
                        "June": 0,
                        "April": 0,
                        "March": 0,
                        "August": 0,
                        "January": 0,
                        "October": 0,
                        "December": 9,
                        "February": 0,
                        "November": 0,
                        "September": 0
                     }
                  }
               }
            }
         }
      },
      {
         id: "15",
         type: "advertisement",
         attributes: {
            name: "Test cas",
            description: "Test ",
            plan_id: null,
            duration: null,
            advertisement_for: null,
            status: null,
            seller_account_id: null,
            start_at: null,
            expire_at: null,
            ads_count: 8,
            jobs_count: 100,
            account_id: 986,
            clicked_count: 0,
            views: 6,
            month_wise_clicked_counts: {

            },
            month_wise_viewed_counts: {
               "2023": {
                  "May": 0,
                  "July": 0,
                  "June": 0,
                  "April": 0,
                  "March": 0,
                  "August": 0,
                  "January": 0,
                  "October": 0,
                  "December": 2,
                  "February": 0,
                  "November": 0,
                  "September": 0
               }
            },
            joblisting: {
               id: 255,
               job_title: "Engineer QA1",
               position_location: "Indiaaa",
               positions: [
                  "Quality"
               ],
               salary_range: 253,
               duration_of_position: "5",
               months_on_board: 12,
               months_off_board: null,
               industry: "Software",
               vessel_type: "Cruship QA 1",
               location: "Ind",
               starting_condition: "29/11/2023",
               job_description: "QA 1",
               responsibilities: "QA",
               required_certifications: [
                  "QA 1"
               ],
               created_at: "2023-11-24T07:23:16.009Z",
               updated_at: "2023-12-15T07:30:00.426Z",
               account_id: 986,
               recruiter_name: "Shubham",
               promoted: false,
               promoted_at: null
            },
            banner: {
               name: "banner",
               record: {
                  id: 15,
                  name: "Test cas",
                  description: "Test ",
                  plan_id: null,
                  duration: null,
                  advertisement_for: null,
                  status: null,
                  seller_account_id: null,
                  start_at: null,
                  expire_at: null,
                  ads_count: 8,
                  jobs_count: 100,
                  account_id: 986,
                  joblisting_id: 255,
                  views: 6,
                  clicked_count: 0,
                  month_wise_clicked_counts: {

                  },
                  month_wise_viewed_counts: {
                     "2023": {
                        "May": 0,
                        "July": 0,
                        "June": 0,
                        "April": 0,
                        "March": 0,
                        "August": 0,
                        "January": 0,
                        "October": 0,
                        "December": 2,
                        "February": 0,
                        "November": 0,
                        "September": 0
                     }
                  }
               }
            }
         }
      }
   ]
}

const mockResponse = { 
   data:[
      {
      id: "585",
      type: "subscription",
      attributes: {
         name: "Plan A",
         price: 2500.0,
         description: {
            "1": "Benefit First",
            "2": "Benefit Second",
            "3": "Benefit Third"
         },
         valid_up_to: "2024-06-06",
         advertisement_type: true,
         expired: false,
         image_link: null,
         subscribed: true
      }
   }
   ]
}
const successOffline={
   "success":"Your request has been created, iSail team will contact you soon."
}
const successOfflineError={
   "errors":[{"order":"Subscription not Active anymore."}]
}
const mockAPICall = jest.fn().mockImplementation(
   (
       instance: any,
       apiCallId: any,
       mockData: any = {},
       messageType: any = MessageEnum.RestAPIResponceSuccessMessage
   ) => {
       const messageRestApiCall = new Message(
           getName(MessageEnum.RestAPIResponceMessage)
       );
       messageRestApiCall.addData(
           getName(MessageEnum.RestAPIResponceDataMessage),
           messageRestApiCall.messageId
       );
       messageRestApiCall.addData(getName(messageType), mockData);
       instance[apiCallId] = messageRestApiCall.messageId;
       const { receive: mockResponse } = instance;
       mockResponse("test", messageRestApiCall);
   }
)

const feature = loadFeature('./__tests__/features/AdvertisingPlanScreen-scenario.feature');

defineFeature(feature, (test) => {

   test('User navigates to AdvertisingPlanScreen', ({ given, when, then }) => {
      let exampleBlockA: ShallowWrapper;
      let instance: AdvertisingPlanScreen;

      given('I am a User loading AdvertisingPlanScreen', () => {
         exampleBlockA = shallow(<AdvertisingPlanScreen {...screenProps} />);
      });
      
      when('I navigate to the AdvertisingPlanScreen', () => {
         instance = exampleBlockA.instance() as AdvertisingPlanScreen
      });

      then('AdvertisingPlanScreen will load with out errors', () => {
         mockAPICall(instance,"apiUserActiveAdvertisingPlanCallId",{
            "data": [
                {
                    "id": "5",
                    "type": "subscription",
                    "attributes": {
                        "name": "New plan added",
                        "price": "9999.0",
                        "description": {
                            "1": "Bumpper Offer 1 new",
                            "2": "Bumper offer 2 new",
                            "3": "Best Offer 3"
                        },
                        "valid_up_to": "2026-03-14",
                        "advertisement_type": true,
                        "expired": false,
                        "image_link": null,
                        "subscribed": true
                    }
                }
            ]
        }
          )
         const getAdsRestApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1);
         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
               data: ArrayPlan.data
            });

         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1.messageId);
         instance.apiGetAdvertisementCallId = getAdsRestApi1.messageId
         runEngine.sendMessage("Unit Test", getAdsRestApi1);

         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1);
         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
         {"data":{"order":{"data":{"id":"296","type":"order","attributes":{"id":296,"order_number":"OD00000280","amount":2,"account_id":202,"coupon_code_id":null,"sub_total":"0.0","total":"0.0","status":"payment_pending","applied_discount":"0.0","cancellation_reason":null,"order_date":null,"placed_at":null,"confirmed_at":null,"delivered_at":null,"cancelled_at":null,"refunded_at":null,"source":null,"payment_failed_at":null,"payment_pending_at":null,"tax_charges":"0.0","is_error":false,"total_tax":null,"created_at":"2024-07-01T19:35:32.651Z","updated_at":"2024-07-01T19:35:32.651Z","account":{"id":"202","type":"account","attributes":{"activated":true,"country_code":"91","user_location":null,"email":"bhcd@gmail.com","first_name":"vff","full_phone_number":"+918978487584","last_name":"v","phone_number":"8978487584","type":"EmailAccount","created_at":"2024-07-01T19:34:47.106Z","updated_at":"2024-07-01T19:35:32.590Z","device_ids":["fw5fL8CWReOj_NtI2xpx9F:APA91bEyV2tcUrrTQQgqi9xqNjYWhVco9d5ScD162se22rOYtHLYRdS5WTp1pXvRhlm7Enhn2Uh5Ion9cHhr76AMERm0bwPMpMmLrh32p5nVzcFdg4Us0tHec7PGQBLNe9y83NcMLWCU"],"unique_auth_id":"SwiCOTspWnl9AZvVeRt6rwtt","notify":true}},"order_transaction":null}}}}}
         );

         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1.messageId);
         instance.CreateOrderApiAdsCallId = getAdsRestApi1.messageId
         runEngine.sendMessage("Unit Test", getAdsRestApi1);

         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1);
         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
         successOffline
         );

         getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1.messageId);
         instance.offlinePaymentsAdsCallId = getAdsRestApi1.messageId
         runEngine.sendMessage("Unit Test", getAdsRestApi1);
      });

      then('I can go back with out errors', () => {
        // const flatlist = exampleBlockA.find({ testID: "adsFlatlist" });
         const data = {
            id: 255,
            job_title: "Engineer QA1",
            position_location: "Indiaaa",
            positions: [
               "Quality"
            ],
            salary_range: 253,
            duration_of_position: "5",
            months_on_board: 12,
            months_off_board: null,
            industry: "Software",
            vessel_type: "Cruship QA 1",
            location: "Ind",
            starting_condition: "29/11/2023",
            job_description: "QA 1",
            responsibilities: "QA",
            required_certifications: [
               "QA 1"
            ],
            created_at: "2023-11-24T07:23:16.009Z",
            updated_at: "2023-12-15T07:30:00.426Z",
            account_id: 986,
            recruiter_name: "Shubham",
            promoted: false,
            promoted_at: null
         } 
         
         //check renderItemType 2
         const dataTwo = {
            id: 255,
            job_title: "Engineer QA1aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            position_location: "Indiaaa",
            positions: [
               "Quality",
               "Quality aaaaaaaaaaaaaaaaaaaaaa"
            ],
            salary_range: 253,
            duration_of_position: "5",
            months_on_board: 12,
            months_off_board: null,
            industry: "Software Engineering",
            vessel_type: "Cruship QA 1aaaaaaaaa",
            location: "Ind",
            starting_condition: "29/11/2023",
            job_description: "QA 1",
            responsibilities: "QA",
            required_certifications: [
               "QA 1"
            ],
            created_at: "2023-11-24T07:23:16.009Z",
            updated_at: "2023-12-15T07:30:00.426Z",
            account_id: 986,
            recruiter_name: "Shubham",
            promoted: false,
            promoted_at: null
         }

      //    let matchingData = exampleBlockA.findWhere(
      //       (node) => node.prop("testID") === "adsFlatlist"
      //     );
      //   matchingData.renderProp('renderItem')({ item: data
      //   });
      //     matchingData.props().keyExtractor({ item : 255}, 255);
      //     expect(matchingData).toHaveLength(1);
      });

      then('Ads renders with out errors', () => {
         const getAdsRestApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
         getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi);
         getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
               message: "No ads present"
            });

         getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi.messageId);
         instance.apiGetAdvertisementCallId = getAdsRestApi.messageId
         runEngine.sendMessage("Unit Test", getAdsRestApi);
      });

      then('I can select general options with out errors', () => {
         // api error
         const getAdsRestApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
         getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi);
         getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            {
               errors: [
                  {
                     message: "No ads present"
                  }
               ],
            });

         getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi.messageId);
         instance.apiGetAdvertisementCallId = getAdsRestApi.messageId
         runEngine.sendMessage("Unit Test", getAdsRestApi);
      });

      then('I can select upload ad button with out errors', () => {
         exampleBlockA.instance().state.activeAdvertisingPlan = 'someValue'; 
         let uploadAd = exampleBlockA.findWhere((node) => node.prop("testID") === "uploadAd");
         uploadAd.simulate('press')
         expect(exampleBlockA.instance().renderAdsContent()).toBeDefined();
        
      });
      then('I can select navigateToPlanScreen ad button with out errors', () => {
         let btnGoBack = exampleBlockA.findWhere((node) => node.prop("testID") === "btnGoBack");
         btnGoBack.simulate('press')
         let btnFrequency = exampleBlockA.findWhere((node) => node.prop("testID") === "btnFrequency");
         btnFrequency.simulate('press')
         let btnStastics = exampleBlockA.findWhere((node) => node.prop("testID") === "btnStastics");
         btnStastics.simulate('press')
         exampleBlockA.instance().state.activeAdvertisingPlan = ''; 
         
         const navigateSpy = jest.spyOn(exampleBlockA.instance(), 'navigateToPlanScreen');
         exampleBlockA.instance().forceUpdate();
         let uploadAd1= exampleBlockA.findWhere((node) => node.prop("testID") === "navigateToPlanScreen");
         uploadAd1.simulate('press')
         expect(navigateSpy).toHaveBeenCalled();
        // expect(exampleBlockA.instance().navigateToPlanScreen()).toBeDefined();
      });

      then('I can leave the screen with out errors', () => {
         instance.componentWillUnmount()
         expect(exampleBlockA).toBeTruthy();
      });

    
     then('I can get offline api without errors',async()=>{
         const getOfflineData = new Message(
             getName(MessageEnum.RestAPIResponceMessage)
         );
         getOfflineData.addData(
             getName(MessageEnum.RestAPIResponceDataMessage),
             getOfflineData.messageId
         );
         getOfflineData.addData(
             getName(MessageEnum.RestAPIResponceSuccessMessage), successOffline
         );
         instance.offlinePaymentsAdsCallId = getOfflineData.messageId;
         runEngine.sendMessage("Unit Test", getOfflineData);

      const getOfflineDataErrorData = new Message(
           getName(MessageEnum.RestAPIResponceMessage)
       );
       getOfflineDataErrorData.addData(
           getName(MessageEnum.RestAPIResponceDataMessage),
           getOfflineDataErrorData.messageId
       );
       getOfflineDataErrorData.addData(
           getName(MessageEnum.RestAPIResponceSuccessMessage), 
           successOfflineError
       );
       instance.offlinePaymentsAdsCallId = getOfflineDataErrorData.messageId;
       runEngine.sendMessage("Unit Test", getOfflineDataErrorData);
     })
     then('I can get createStore api without errors',async()=>{
         const getCreatestoreData = new Message(
             getName(MessageEnum.RestAPIResponceMessage)
         );
         getCreatestoreData.addData(
             getName(MessageEnum.RestAPIResponceDataMessage),
             getCreatestoreData.messageId
         );
         getCreatestoreData.addData(
             getName(MessageEnum.RestAPIResponceSuccessMessage), 
             {"data":{"order":{"data":{"id":"296","type":"order","attributes":{"id":296,"order_number":"OD00000280","amount":2,"account_id":202,"coupon_code_id":null,"sub_total":"0.0","total":"0.0","status":"payment_pending","applied_discount":"0.0","cancellation_reason":null,"order_date":null,"placed_at":null,"confirmed_at":null,"delivered_at":null,"cancelled_at":null,"refunded_at":null,"source":null,"payment_failed_at":null,"payment_pending_at":null,"tax_charges":"0.0","is_error":false,"total_tax":null,"created_at":"2024-07-01T19:35:32.651Z","updated_at":"2024-07-01T19:35:32.651Z","account":{"id":"202","type":"account","attributes":{"activated":true,"country_code":"91","user_location":null,"email":"bhcd@gmail.com","first_name":"vff","full_phone_number":"+918978487584","last_name":"v","phone_number":"8978487584","type":"EmailAccount","created_at":"2024-07-01T19:34:47.106Z","updated_at":"2024-07-01T19:35:32.590Z","device_ids":["fw5fL8CWReOj_NtI2xpx9F:APA91bEyV2tcUrrTQQgqi9xqNjYWhVco9d5ScD162se22rOYtHLYRdS5WTp1pXvRhlm7Enhn2Uh5Ion9cHhr76AMERm0bwPMpMmLrh32p5nVzcFdg4Us0tHec7PGQBLNe9y83NcMLWCU"],"unique_auth_id":"SwiCOTspWnl9AZvVeRt6rwtt","notify":true}},"order_transaction":null}}}}}
         );
         instance.CreateOrderApiAdsCallId = getCreatestoreData.messageId;
         runEngine.sendMessage("Unit Test", getCreatestoreData);

      const getCreatestoreDataErrorData = new Message(
           getName(MessageEnum.RestAPIResponceMessage)
       );
       getCreatestoreDataErrorData.addData(
           getName(MessageEnum.RestAPIResponceDataMessage),
           getCreatestoreDataErrorData.messageId
       );
       getCreatestoreDataErrorData.addData(
           getName(MessageEnum.RestAPIResponceSuccessMessage), 
           successOfflineError
       );
       instance.CreateOrderApiAdsCallId = getCreatestoreDataErrorData.messageId;
       runEngine.sendMessage("Unit Test", getCreatestoreDataErrorData);
     })
     
      then("fetching user active advertising plan", () =>{
         mockAPICall(instance,"apiUserActiveAdvertisingPlanCallId", 
         {"data":[{"id":"2","type":"subscription","attributes":{"name":"Subscription Plan","price":"2.0","description":{"1":"benefit"},"valid_for":10,"advertisement_type":true,"max_advertisements":15,"active":true,"for_recruiter":false,"expired":null,"image_link":null,"subscribed":false,"next_billing_date":null}},{"id":"3","type":"subscription","attributes":{"name":"Ads Plan 2","price":"3.0","description":{"1":"big benefits"},"valid_for":10,"advertisement_type":true,"max_advertisements":2,"active":true,"for_recruiter":false,"expired":null,"image_link":null,"subscribed":false,"next_billing_date":null}},{"id":"7","type":"subscription","attributes":{"name":"Plan X","price":"4.0","description":{"1":"Recruiter Benefit"},"valid_for":12,"advertisement_type":true,"max_advertisements":8,"active":true,"for_recruiter":true,"expired":null,"image_link":null,"subscribed":false,"next_billing_date":null}}]}
         );
      });
   });
});
