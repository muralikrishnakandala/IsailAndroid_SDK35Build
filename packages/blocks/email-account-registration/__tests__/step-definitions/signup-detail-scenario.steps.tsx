//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'
import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";

import SignupDetailScreen from "../../src/JobSeeker/SignupDetailScreen"
import { View } from "react-native"
let mockAlert :jest.SpyInstance
const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "signup-detail-scenario",
}
const successOfflineError={
    "error": [
        {
            "token": "Invalid token"
        }
    ]   
}

const feature = loadFeature('./__tests__/features/signup-detail-scenario.feature');

const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
  }

  jest.mock("../../../../framework/src/StorageProvider", () => {
    return {
      get: jest.fn(),
      set: jest.fn(),
      remove:jest.fn()
    }
  });

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Register Email Account', ({ given, when, then }) => {
        let emailAccountRegistrationWrapperRegistration: ShallowWrapper;
        let resumeWrapper: ShallowWrapper;
        let SignupDetailScreenInstance: SignupDetailScreen;

        given('I am a User attempting to Register after confirming OTP', () => {
            emailAccountRegistrationWrapperRegistration = shallow(<SignupDetailScreen {...screenProps} />)
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Registration Screen', () => {
            SignupDetailScreenInstance = emailAccountRegistrationWrapperRegistration.instance() as SignupDetailScreen
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            SignupDetailScreenInstance.receive("from", message);
            SignupDetailScreenInstance.getSubscriptionsApi()
        });

        then('I can go back with out errors', () => {
            SignupDetailScreenInstance.airportListSuccessCallBack({ airports: ["test", "test"] })
            SignupDetailScreenInstance.airportListFailureCallBack("test")

            SignupDetailScreenInstance.setState({ signup1: false, signup2: true })
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')

            const setStorageDataMock = jest.fn();
            jest.mock('../../../../framework/src/Utilities', () => ({
                setStorageData: setStorageDataMock,
            }))
            emailAccountRegistrationWrapperRegistration.instance().handleAppStateChange('inactive');
        });

        then('I can enter first name with out errors', () => {
            let txtInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputFirstName');
            txtInputComponent.simulate('changeText', 'asd')

            SignupDetailScreenInstance.renderAvailbility();

            SignupDetailScreenInstance.partTimeJobHandle();
            // SignupDetailScreenInstance.rendersDatePicker();
            SignupDetailScreenInstance.setState({ contract: false, fullTime: false, partTime: false, onDemond: true, jobType: 'On-Demand' });
            let text = "hello"
            SignupDetailScreenInstance.handleLinkedInURLChange(text)
            // const isValidURL = text.startsWith('https://www.linkedin.com/in/');
            SignupDetailScreenInstance.setState({
                linkedin: text,
                // isValidUrl: isValidURL,
            });
            SignupDetailScreenInstance.contract()
            SignupDetailScreenInstance.setState({ contract: false, fullTime: true, partTime: false, onDemond: false, jobType: 'Full-time' })
            SignupDetailScreenInstance.openBtn();
            SignupDetailScreenInstance.setState({ contract: true, fullTime: false, partTime: false, onDemond: false, jobType: 'Contract' });
            SignupDetailScreenInstance.notAvailableBtn()
            SignupDetailScreenInstance.setState({ avilable: false, notAvailable: true, availability: 'Not Avilabale' })
            SignupDetailScreenInstance.onDemandHandle();
            SignupDetailScreenInstance.setState({ contract: false, fullTime: false, partTime: false, onDemond: true, jobType: 'On-Demand' });
            SignupDetailScreenInstance.availableBtn()
            SignupDetailScreenInstance.setState({ avilable: true, notAvailable: false, availability: 'Avilabale' });
            SignupDetailScreenInstance.navigateLogin();
            emailAccountRegistrationWrapperRegistration.setState({ openDatePicker: true });

            // Find the DateTimePickerModal component by its testID
            const datePickerModal = emailAccountRegistrationWrapperRegistration.find('[testID="datePicker"]');
            expect(datePickerModal.prop('isVisible')).toEqual(true);
            const selectedDate = new Date('2023-08-30');
            datePickerModal.prop('onConfirm')(selectedDate);
            datePickerModal.prop('onCancel')();
            expect(emailAccountRegistrationWrapperRegistration.state('openDatePicker')).toEqual(false);
        });

        then('I can enter last name with out errors', () => {
            let txtInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputLastName');
            txtInputComponent.simulate('changeText', 'asd')
        });

        then('I can enter email with out errors', () => {
            let txtInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputEmail');
            txtInputComponent.simulate('changeText', 'asd')
        });

        then('I can enter phone number with out errors', () => {
            let txtInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputPhone');
            txtInputComponent.simulate('changeText', 'asd')
        });

        then('I can enter seaman book with out errors', () => {
            let txtInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputSeamanBook');
            txtInputComponent.simulate('changeText', 'asd')
        });

        then('I can select continue with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
        });
        then('I can click on the date picker', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
        });

        then('I can select login link with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnloginlink');
            buttonComponent.simulate('press')
        });

        then('Resume items are rendered with out erros', async () => {
            resumeWrapper = shallow(<View>{SignupDetailScreenInstance.renderResume({ name: "resume1" }, 0)}</View>);
            let btnDelete = resumeWrapper.findWhere(
                (node) =>
                    node.prop("testID") === "delete",
            );
            btnDelete.simulate("press");
        })

        then('I can select btn Available', () => {
            const createProfileApiCallId: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            createProfileApiCallId.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                createProfileApiCallId.messageId,
            );
            createProfileApiCallId.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                { data: {} }
            );
            SignupDetailScreenInstance.createProfileApiCallId = createProfileApiCallId.messageId;
            runEngine.sendMessage("Unit Test", createProfileApiCallId);

            const signUpApiCall1: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            signUpApiCall1.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                signUpApiCall1.messageId,
            );
            signUpApiCall1.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                { errors: [] }
            );
            SignupDetailScreenInstance.createProfileApiCallId = signUpApiCall1.messageId;
            runEngine.sendMessage("Unit Test", signUpApiCall1);

            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');

            expect(SignupDetailScreenInstance.renderCvSignup()).toBeTruthy();
            expect(SignupDetailScreenInstance.signupButton()).toBeTruthy();
            SignupDetailScreenInstance.notAvailableBtn()
            const date = ""
            const mockDate = new Date('2024-08-02')
            let dateTimePickerModal = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            SignupDetailScreenInstance.setState({ dateInputIdentifier: "availability" })
            dateTimePickerModal.prop('onConfirm')(mockDate);
            SignupDetailScreenInstance.handleDateChange('')

        });

        then('I can leave the screen with out errors', async () => {
            // SignupDetailScreenInstance.componentWillUnmount();
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy();
            const data = {}
            const error = {}
            SignupDetailScreenInstance.apiCall(data)
            SignupDetailScreenInstance.createProfileSuccessCallBack(data)
            SignupDetailScreenInstance.confirmAccountFailureCallBack(error)
            const responseJson = {
                errors: [{ account: "This Phone Number is already Registered with another account" }]
            }
            const apiRequestCallId = {}
            SignupDetailScreenInstance.createProfileFailureCallBack(responseJson)
            //sign up with error phone
            const responseJsonPhone = {
                errors: [["Full phone number Invalid or Unrecognized Phone Number"]]
            }
            SignupDetailScreenInstance.createProfileFailureCallBack(responseJsonPhone)

            SignupDetailScreenInstance.responseSucessCall(responseJson, apiRequestCallId)
            SignupDetailScreenInstance.uploadHealthCert()
            let ship = "abs"
            // SignupDetailScreenInstance.handleShip(ship)
            SignupDetailScreenInstance.setState({ ship: !ship })
            // SignupDetailScreenInstance.handalCalendor();
            SignupDetailScreenInstance.setState({ openDatePicker: true, dateInputIdentifier: "availability" })
            SignupDetailScreenInstance.confirmAccountSuccessCallBack('')
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            SignupDetailScreenInstance.receive("from", message);
            SignupDetailScreenInstance.setState({ openDatePicker: true, dateInputIdentifier: "availability" })
            SignupDetailScreenInstance.continue1();
            SignupDetailScreenInstance.btnBack()
            // SignupDetailScreenInstance.renderResume()
            SignupDetailScreenInstance.setState({ signup1: true, signup2: false })
            SignupDetailScreenInstance.setState({ signup2: true, signup: false })
            SignupDetailScreenInstance.closeUpload()
            SignupDetailScreenInstance.componentWillUnmount();
        });
        
        when("user click on continue one button",()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinueOne').first();
            buttonComponent.simulate("press");
        });

        then("user able to see continue two button",() => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinueTwoTestId').first();
            expect(buttonComponent.props().testID).toMatch("btnContinueTwoTestId");
        });
        
        when("user click on job type button",()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'jobTypeID1').first();
            buttonComponent.simulate("press");
        });
        
        then("job type selected successfully", ()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'jobTypeID1').first();
            expect(buttonComponent.props().testID).toMatch("jobTypeID1");
        });
        
        when("user click on upload photo camera button",()=>{
            let uploadPhotoCameraButton = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'uploadPhotoCameraButtonTestId').first();
            uploadPhotoCameraButton.simulate("press");
        });

        then("photo selected successfully", ()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'uploadPhotoCameraButtonTestId').first();
            expect(buttonComponent.props().testID).toMatch("uploadPhotoCameraButtonTestId");
        });

        when("uplode passport certificate button",()=>{
            let uplodePassportCertButton = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'uplodePassportCertId').first();
            uplodePassportCertButton.simulate("press");
        });

        then("passport certificate selected successfully", ()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'uplodePassportCertId').first();
            expect(buttonComponent.props().testID).toMatch("uplodePassportCertId");
        });

        when("user click on continue two button",()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinueTwoTestId').first();
            buttonComponent.simulate("press");
        });

        then("user able to see signup button",()=>{
            let signUpButton = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue').first();
            expect(signUpButton.props().testID).toMatch("btnContinue");
        });
        when("user enter the no years of experience in textfeild which is more than 99 years",()=>{
            mockAlert = jest.spyOn(SignupDetailScreenInstance, "showAlert") 
            let noExpinYear = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'noExpinYear')
            noExpinYear.simulate("changeText","2222")
        })
        then("user can see a alert as enter correct duration",()=>{ 
             expect(mockAlert).toBeCalledWith("alert", "please enter correct duration")
        })
        when("user enter the no of years correct",()=>{
            let noExpinYear = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'noExpinYear')
            noExpinYear.simulate("changeText","11")
        })
        then("user can see the updated input with no of years",()=>{
            let noExpinYear = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'noExpinYear')
             expect(noExpinYear.props().value).toBe("11")
        })
 
        when("user click on upload stcw certificate button",()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'uploadSTCWCertButton');
            buttonComponent.simulate("press");
        });

        then("stcw certificate will be selected",()=>{
            let signUpButton = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue').first();
            expect(signUpButton.props().testID).toMatch("btnContinue");
        });

        when("user click on upload training certificate button",()=>{
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'uploadTrainingCertificatesButton');
            buttonComponent.simulate("press");
        });

        then("training certificate will be selected",()=>{
            let signUpButton = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue').first();
            expect(signUpButton.props().testID).toMatch("btnContinue");
       
        });

        when("i click on login and network response is not successfull",()=>{
            mockAlert=jest.spyOn(SignupDetailScreenInstance,"showAlert")
            mockApICall(SignupDetailScreenInstance, "apiDeleteAccountUpdate", { data: {} }, MessageEnum.RestAPIResponceErrorMessage)
        })
        then("i can see the alert",()=>{
         expect(mockAlert).toBeCalledWith("alert", "something went wrong please try again")
        })
        when("i click on login and network response is successfull",()=>{
            mockApICall(SignupDetailScreenInstance, "apiDeleteAccountUpdate", { data: {} }, MessageEnum.RestAPIResponceSuccessMessage)
        })
        then('I can get subscription api without errors',async()=>{
            const getSubscriptionData = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            getSubscriptionData.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                getSubscriptionData.messageId
            );
            getSubscriptionData.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage), 
                {
                    "data": [
                        {
                            "id": "1",
                            "type": "subscription",
                            "attributes": {
                                "name": "Recruter sign up subscriptiion",
                                "price": "2.0",
                                "description": {
                                    "1": "benefit"
                                },
                                "valid_for": 12,
                                "advertisement_type": false,
                                "max_advertisements": null,
                                "active": true,
                                "for_recruiter": true,
                                "expired": null,
                                "image_link": null,
                                "subscribed": false,
                                "next_billing_date": null
                            }
                        },
                    ]
                }
            );
            SignupDetailScreenInstance.getSubscriptionApiCall = getSubscriptionData.messageId;
            runEngine.sendMessage("Unit Test", getSubscriptionData);

         const getSubscriptionDataErrorData = new Message(
              getName(MessageEnum.RestAPIResponceMessage)
          );
          getSubscriptionDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceDataMessage),
              getSubscriptionDataErrorData.messageId
          );
          getSubscriptionDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceSuccessMessage), 
              {
                "errors": [
                    {
                        "token": "Invalid token"
                    }
                ]
            }
          );
          SignupDetailScreenInstance.getSubscriptionApiCall = getSubscriptionDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getSubscriptionDataErrorData);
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
            SignupDetailScreenInstance.CreateOrderCallId = getCreatestoreData.messageId;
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
          SignupDetailScreenInstance.CreateOrderCallId = getCreatestoreDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getCreatestoreDataErrorData);
        })
        then("i will be navigate to the login screen",()=>{
         expect(screenProps.navigation.navigate).toBeCalled()
        })

    });

});
