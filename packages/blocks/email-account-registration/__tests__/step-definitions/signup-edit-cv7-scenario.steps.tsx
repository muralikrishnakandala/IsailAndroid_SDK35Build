//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen4 from "../../src/JobSeeker/SignupEditCvScreen7"
import { Message } from "../../../../framework/src/Message";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Alert } from 'react-native';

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
    id: "asdf",
    route: {
        params: {
            editCV: true,
            profileData: {
                bio: "bio",
                firstName: "name",
                lastName: "name",
                middleName: "name",
                email: "asdf@asdf.adsf",
                mobilePhone: "+92 12312312344",
                dateOfAvailability: "asdf",
                position: "asdf",
                height: "asdf",
                weight: "asdf",
                sex: "asdf",
                bloodGroup: "adsf",
                boilerSuitSize: "sdf",
                colorOfEyes: "asdf",
                colorOfHair: "asdfasdf",
                dateOfBirth: "asdf",
                nationality: "sdff",
                city: "city",
                nearestIntAirPort: "asdfaf",
            },
            passPortAndVisaData: {
                "sid": "123456",
                "passport_number": "ABC123",
                "expiry_date": "2023-10-20",
                "us_visa": "Yes",
            },
            seamanBookData: [{
                "seamen_book_number": "asdfgh",
                "place_of_issue": "Ahmedabad",
                "issue_date": "2023-05-20",
                "expiry_date": "2028-05-20",
            }],
            professionalQualificationData: [{
                "course": "Computer Engineering",
                "institution": "KSV",
                "qualification": "Bachelors of Engineering",
                "grade": "A",
                "start_date": "2017-05-20",
                "end_date": "2021-05-20",
            }],
            licenseData: [{
                "course": "Computer Engineering",
                "institution": "KSV",
                "qualification": "Bachelors of Engineering",
                "grade": "A",
                "start_date": "2017-05-20",
                "end_date": "2021-05-20",
            }],
            stcwCoursesData: [{
                "stcw_course": "Course1",
                "certificate_number": "123456",
                "issue_date": "2022-05-20",
                "expiry_date": "2027-05-20",
                "issuing_body": "Issuing Authority",
            }],
            workExperienceData: [{
                "company": "Company A",
                "vessel_name": "Vessel",
                "vessel_type": "Cylindrical",
                "vessel_dwt": "asdf",
                "vessel_imo": "lkjh",
                "vessel_position": "Top",
                "start_date": "2021-05-20",
                "end_date": "2023-05-20",

            }]
        }
    }
}
const successOffline={
    "success":"Your request has been created, iSail team will contact you soon."
}
const successOfflineError={
    "errors":[{"order":"Subscription not Active anymore."}]
}
const profileData = {
    bio: "bio",
    firstName: "name",
    lastName: "name",
    middleName: "name",
    email: "asdf@asdf.adsf",
    mobilePhone: "+92 12312312344",
    dateOfAvailability: "asdf",
    position: "asdf",
    height: "asdf",
    weight: "asdf",
    sex: "asdf",
    bloodGroup: "adsf",
    boilerSuitSize: "sdf",
    colorOfEyes: "asdf",
    colorOfHair: "asdfasdf",
    dateOfBirth: "asdf",
    nationality: "sdff",
    city: "city",
    nearestIntAirPort: "asdfaf",
}
const passPortAndVisaData = {
    "sid": "123456",
    "passport_number": "ABC123",
    "expiry_date": "2023-10-20",
    "us_visa": "Yes",
}
const seamanBookData = [{
    "seamen_book_number": "asdfgh",
    "place_of_issue": "Ahmedabad",
    "issue_date": "2023-05-20",
    "expiry_date": "2028-05-20",
}]
const professionalQualificationData = [{
    "course": "Computer Engineering",
    "institution": "KSV",
    "qualification": "Bachelors of Engineering",
    "grade": "A",
    "start_date": "2017-05-20",
    "end_date": "2021-05-20",
}]
const licenseData = [{
    "course": "Computer Engineering",
    "institution": "KSV",
    "qualification": "Bachelors of Engineering",
    "grade": "A",
    "start_date": "2017-05-20",
    "end_date": "2021-05-20",
}]
const stcwCoursesData = [{
    "stcw_course": "Course1",
    "certificate_number": "123456",
    "issue_date": "2022-05-20",
    "expiry_date": "2027-05-20",
    "issuing_body": "Issuing Authority",
}]
const workExperienceData = [{
    "company": "Company A",
    "vessel_name": "Vessel",
    "vessel_type": "Cylindrical",
    "vessel_dwt": "asdf",
    "vessel_imo": "lkjh",
    "vessel_position": "Top",
    "start_date": "2021-05-20",
    "end_date": "2023-05-20",

}]

const feature = loadFeature('./__tests__/features/signup-edit-cv7-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
        
    });

    test('Edit cv', ({ given, when, then }) => {
        let SignupEditCvScreen4WrapperRegistration: ShallowWrapper;
        let instance: SignupEditCvScreen4;

        given('I am a User attempting to Edit my cv', () => {
            SignupEditCvScreen4WrapperRegistration = shallow(<SignupEditCvScreen4 {...screenProps} />)
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Edit cv Screen', () => {
            instance = SignupEditCvScreen4WrapperRegistration.instance() as SignupEditCvScreen4
        });

        then('I can go back with out errors', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
        });

        then('I can enter height with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'height');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter weight with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'weight');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter bloodGroup with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'bloodGroup');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter gender with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'gender');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter suitSize with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'suitSize');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter eyeColor with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'eyeColor');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter hairColor with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'hairColor');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can update CV with out errors', () => {
            let msgRegistrationErrorRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgRegistrationErrorRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgRegistrationErrorRestAPI);
            msgRegistrationErrorRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            { errors: true });

            instance.updateProfileApiCallId = msgRegistrationErrorRestAPI
            runEngine.sendMessage("Unit Test", msgRegistrationErrorRestAPI)

            let msgRegistrationErrorRestAPI1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgRegistrationErrorRestAPI1.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgRegistrationErrorRestAPI1);
            msgRegistrationErrorRestAPI1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: {}
                });

            instance.updateProfileApiCallId = msgRegistrationErrorRestAPI1
            runEngine.sendMessage("Unit Test", msgRegistrationErrorRestAPI1)
        });

        then('I can select next with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            txtInputComponent.simulate('press')
            instance.bottomTabNavigateScreen()
            instance.createProfile(undefined, undefined, undefined, undefined, undefined, undefined, undefined)

            instance.createProfile(profileData, passPortAndVisaData, seamanBookData, professionalQualificationData, licenseData, stcwCoursesData, workExperienceData)

        });
        then('I can navigate to the Login screen', () => {
            instance.loginPageNavigation();
            expect(screenProps.navigation.navigate).toHaveBeenCalledWith("LoginScreen", { type: "oppurtunity" });
        });
        then('I can get create api without errors',async()=>{
            
            const getCreateApiData = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            getCreateApiData.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                getCreateApiData.messageId
            );
            getCreateApiData.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),  {"data":{"order":{"data":{"id":"296","type":"order","attributes":{"id":296,"order_number":"OD00000280","amount":2,"account_id":202,"coupon_code_id":null,"sub_total":"0.0","total":"0.0","status":"payment_pending","applied_discount":"0.0","cancellation_reason":null,"order_date":null,"placed_at":null,"confirmed_at":null,"delivered_at":null,"cancelled_at":null,"refunded_at":null,"source":null,"payment_failed_at":null,"payment_pending_at":null,"tax_charges":"0.0","is_error":false,"total_tax":null,"created_at":"2024-07-01T19:35:32.651Z","updated_at":"2024-07-01T19:35:32.651Z","account":{"id":"202","type":"account","attributes":{"activated":true,"country_code":"91","user_location":null,"email":"bhcd@gmail.com","first_name":"vff","full_phone_number":"+918978487584","last_name":"v","phone_number":"8978487584","type":"EmailAccount","created_at":"2024-07-01T19:34:47.106Z","updated_at":"2024-07-01T19:35:32.590Z","device_ids":["fw5fL8CWReOj_NtI2xpx9F:APA91bEyV2tcUrrTQQgqi9xqNjYWhVco9d5ScD162se22rOYtHLYRdS5WTp1pXvRhlm7Enhn2Uh5Ion9cHhr76AMERm0bwPMpMmLrh32p5nVzcFdg4Us0tHec7PGQBLNe9y83NcMLWCU"],"unique_auth_id":"SwiCOTspWnl9AZvVeRt6rwtt","notify":true}},"order_transaction":null}}}}}
            );
            instance.updateProfileApiCallId = getCreateApiData.messageId;
            runEngine.sendMessage("Unit Test", getCreateApiData);

         const getCreateApiDataErrorData = new Message(
              getName(MessageEnum.RestAPIResponceMessage)
          );
          getCreateApiDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceDataMessage),
              getCreateApiDataErrorData.messageId
          );
          getCreateApiDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceSuccessMessage), 
              successOfflineError
          );
          instance.updateProfileApiCallId = getCreateApiDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getCreateApiDataErrorData);
        })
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
            instance.offlinePaymentsCallId = getOfflineData.messageId;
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
          instance.offlinePaymentsCallId = getOfflineDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getOfflineDataErrorData);
        })
        then('I can leave the screen with out errors', () => {
            const error = "stop loading"
            instance.handleUpdateProfileFailure(error)
            instance.componentWillUnmount();
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy();
        });

    });
});
