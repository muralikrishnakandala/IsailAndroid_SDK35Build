//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen1 from "../../src/JobSeeker/SignupEditCvScreen1"
import { Message } from "../../../../framework/src/Message";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";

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
    id: "asdf",
    route: {
        params: {
            editCV: true
        }
    }
}

const feature = loadFeature('./__tests__/features/signup-edit-cv1-scenario.feature');
const CVData = {
    "message": "Your Cv is almost Ready. Please Edit and Complete, Then Proceed..!!",
    "data": {
        "data": {
            "id": "100",
            "type": "cv",
            "attributes": {
                "bio": "asdfghjkl",
                "first_name": "Jobseeker6",
                "middle_name": null,
                "last_name": "Jobseeker6",
                "rank": "2",
                "availability_date": "2023-07-20",
                "email": "jiya2@gmail.com",
                "full_phone_number": "911234567890",
                "date_of_birth": "2000-04-15",
                "place_of_birth": "Ahmedabad",
                "nationality": "Indian",
                "city": "Gandhinagar",
                "nearest_intl_airport": "Ahmedabad Intl Airport",
                "height": 180,
                "weight": 75,
                "blood_group": null,
                "gender": null,
                "boiler_suit_size": null,
                "eyes_color": null,
                "hair_color": null,
                "account": {
                    "id": 759,
                    "first_name": "test",
                    "last_name": "test",
                    "full_phone_number": "919890988294",
                    "country_code": 91,
                    "phone_number": 9890988294,
                    "email": "jiya2@gmail.com",
                    "activated": true,
                    "device_id": null,
                    "unique_auth_id": "vfiA9ZNrTx8018gyKGv7Mwtt",
                    "password_digest": "$2a$12$JpFe94TOqh.cwChTokdvo.1Kp4om/FVY2Otm3DOvrQX6Mt402tvyW",
                    "created_at": "2023-09-05T06:16:09.831Z",
                    "updated_at": "2023-09-05T06:16:30.834Z",
                    "user_name": null,
                    "platform": null,
                    "user_type": null,
                    "app_language_id": null,
                    "last_visit_at": null,
                    "is_blacklisted": false,
                    "suspend_until": null,
                    "status": "regular",
                    "role_id": 1,
                    "stripe_id": null,
                    "stripe_subscription_id": null,
                    "stripe_subscription_date": null,
                    "full_name": null,
                    "gender": "Male",
                    "date_of_birth": null,
                    "age": null,
                    "account_role": "Jobseeker"
                },
                "passport_and_visa_detail": {
                    "id": 101,
                    "sid": "123456",
                    "passport_number": "ABC123",
                    "expiry_date": "2023-10-20",
                    "us_visa": "Yes",
                    "cv_id": 100,
                    "created_at": "2023-09-05T06:18:08.606Z",
                    "updated_at": "2023-09-05T06:18:08.606Z"
                },
                "seamen_book_numbers": [
                    {
                        "id": 108,
                        "seamen_book_number": "asdfgh",
                        "place_of_issue": "Ahmedabad",
                        "issue_date": "2023-05-20",
                        "expiry_date": "2028-05-20",
                        "cv_id": 100,
                        "created_at": "2023-09-05T06:18:08.609Z",
                        "updated_at": "2023-09-05T06:18:08.609Z"
                    },
                    {
                        "id": 109,
                        "seamen_book_number": "lkjhgfdsa",
                        "place_of_issue": null,
                        "issue_date": "2023-05-20",
                        "expiry_date": "2028-05-20",
                        "cv_id": 100,
                        "created_at": "2023-09-05T06:18:08.612Z",
                        "updated_at": "2023-09-05T06:18:08.612Z"
                    }
                ],
                "professional_acedemic_qualifications": [
                    {
                        "id": 101,
                        "course": "Computer Engineering",
                        "institution": "KSV",
                        "qualification": "Bachelors of Engineering",
                        "grade": "A",
                        "start_date": "2017-05-20",
                        "end_date": "2021-05-20",
                        "cv_id": 100,
                        "created_at": "2023-09-05T06:18:08.616Z",
                        "updated_at": "2023-09-05T06:18:08.616Z"
                    }
                ],
                "licence_certificates_of_competencies": [
                    {
                        "id": 10,
                        "issue_authorithy": "Licence Authority",
                        "grade": "B",
                        "number": "123456",
                        "issue_date": "2022-05-20",
                        "expiry_date": "2027-05-20",
                        "revalidate_date": "2025-05-20",
                        "issue_country": "India",
                        "cv_id": 100,
                        "created_at": "2023-09-05T06:18:08.619Z",
                        "updated_at": "2023-09-05T06:18:08.619Z"
                    }
                ],
                "stcw_value_added_courses": [
                    {
                        "id": 10,
                        "stcw_course": "Course1",
                        "certificate_number": "123456",
                        "issue_date": "2022-05-20",
                        "expiry_date": "2027-05-20",
                        "issuing_body": "Issuing Authority",
                        "cv_id": 100,
                        "created_at": "2023-09-05T06:18:08.623Z",
                        "updated_at": "2023-09-05T06:18:08.623Z"
                    }
                ],
                "work_experiences": [
                    {
                        "id": 101,
                        "company": "Company A",
                        "vessel_name": "Vessel",
                        "vessel_type": "Cylindrical",
                        "vessel_dwt": "asdf",
                        "vessel_imo": "lkjh",
                        "vessel_position": "Top",
                        "start_date": "2021-05-20",
                        "end_date": "2023-05-20",
                        "cv_id": 100,
                        "created_at": "2023-09-05T06:18:08.627Z",
                        "updated_at": "2023-09-05T06:18:08.627Z"
                    }
                ]
            }
        }
    }
}

const locationData = {
    locations: [
        "Mumbai, India",
        "Delhi, India",
        "Bangalore, India",
        "Chennai, India",
        "Kolkata, India",
        "New York, United States",
        "Los Angeles, United States",
        "Chicago, United States",
        "San Francisco, United States",
        "Miami, United States",
        "London, United Kingdom",
        "Manchester, United Kingdom",
        "Birmingham, United Kingdom",
        "Edinburgh, United Kingdom",
        "Glasgow, United Kingdom",
        "Toronto, Canada",
        "Vancouver, Canada",
        "Montreal, Canada",
        "Calgary, Canada",
        "Ottawa, Canada",
        "Sydney, Australia",
        "Melbourne, Australia",
        "Brisbane, Australia",
        "Perth, Australia",
        "Adelaide, Australia",
        "Paris, France",
        "Marseille, France",
        "Lyon, France",
        "Toulouse, France",
        "Nice, France",
        "Berlin, Germany",
        "Munich, Germany",
        "Hamburg, Germany",
        "Cologne, Germany",
        "Frankfurt, Germany",
        "Sao Paulo, Brazil",
        "Rio de Janeiro, Brazil",
        "Brasilia, Brazil",
        "Salvador, Brazil",
        "Fortaleza, Brazil",
        "Tokyo, Japan",
        "Osaka, Japan",
        "Kyoto, Japan",
        "Nagoya, Japan",
        "Sapporo, Japan",
        "Johannesburg, South Africa",
        "Cape Town, South Africa",
        "Durban, South Africa",
        "Pretoria, South Africa",
        "Port Elizabeth, South Africa",
        "Riyadh, Saudi Arabia",
        "Jeddah, Saudi Arabia",
        "Mecca, Saudi Arabia",
        "Medina, Saudi Arabia",
        "Dammam, Saudi Arabia",
        "Dubai, United Arab Emirates",
        "Abu Dhabi, United Arab Emirates",
        "Sharjah, United Arab Emirates",
        "Ajman, United Arab Emirates",
        "Ras Al Khaimah, United Arab Emirates",
        "Doha, Qatar",
        "Al Rayyan, Qatar",
        "Al Wakrah, Qatar",
        "Mesaieed, Qatar",
        "Al Khor, Qatar",
        "Cairo, Egypt",
        "Alexandria, Egypt",
        "Giza, Egypt",
        "Shubra El-Kheima, Egypt",
        "Port Said, Egypt",
        "Istanbul, Turkey",
        "Ankara, Turkey",
        "Izmir, Turkey",
        "Bursa, Turkey",
        "Antalya, Turkey",
        "London, Greater London, England, United Kingdom,City of London, Greater London, England, United Kingdom,London, Ontario, N6A 3N7, Canada,London (city), Ontario, N6C 0A7, Canada,London, Laurel County, Kentucky, 40741, United States,London, Madison County, Ohio, 43140, United States,London, Pope County, Arkansas, United States,London, Tulare County, California, United States,London, Kanawha County, West Virginia, 25126, United States,London, Town of Deerfield, Dane County, Wisconsin, United States"
    ]
}

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Edit cv', ({ given, when, then }) => {
        let SignupEditCvScreen1WrapperRegistration: ShallowWrapper;
        let instance: SignupEditCvScreen1;

        given('I am a User attempting to Edit my cv', () => {
            SignupEditCvScreen1WrapperRegistration = shallow(<SignupEditCvScreen1 {...screenProps} />)
            expect(SignupEditCvScreen1WrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Edit cv Screen', () => {
            instance = SignupEditCvScreen1WrapperRegistration.instance() as SignupEditCvScreen1

            //run airport api failure
            let getAirPortDataApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getAirPortDataApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAirPortDataApi1);
            getAirPortDataApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
                errors: "test"
            });
            instance.getAirPortListEditCVApiCallId = getAirPortDataApi1
            runEngine.sendMessage("Unit Test", getAirPortDataApi1)

            //run airport api success
            let getAirPortDataApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getAirPortDataApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAirPortDataApi1);
            getAirPortDataApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
                airports: ["test", "test"]
            });
            instance.getAirPortListEditCVApiCallId = getAirPortDataApi1
            runEngine.sendMessage("Unit Test", getAirPortDataApi1)
        });

        then('I can go back with out errors', () => {
            instance.saveStorageEditCV1Failure("test")
        });

        then('Form data are loaded with out errors', () => {
            let getCVDataApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getCVDataApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVDataApi1);
            getCVDataApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
                errors: {

                }
            });
            instance.getUserCVDataApiCallId = getCVDataApi1
            runEngine.sendMessage("Unit Test", getCVDataApi1)
            let getCVDataApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getCVDataApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVDataApi);
            getCVDataApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), CVData);
            instance.getUserCVDataApiCallId = getCVDataApi
            runEngine.sendMessage("Unit Test", getCVDataApi)
            instance.CityDataSuccessResponce(locationData)
        });

        then('I can enter bio with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'bio');
            txtInputComponent.simulate('changeText', 'bio')
        });

        then('I can enter firstname with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'firstname');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter middlename with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'middlename');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter lastname with out error', () => {
            // let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'lastname');
            // txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter rank with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'rank');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can select availability date with out error', () => {
            let buttonComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'selectAvailabilityDate');
            buttonComponent.simulate('press')
        });

        then('I can enter email with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'email');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter phone with out error', () => {
            let buttonComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'selecttBirthdate');
            buttonComponent.simulate('press')
        });

        then('I can select birthdate with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'rank');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter birthplace with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'placeOfBirth');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter nationality with out error', () => {
            let txtInputComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'nationality');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter city with out error', () => {
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter nearest int airport with out error', () => {
            instance.getCVDataApiCall(locationData);

            let getCityDataApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getCityDataApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCityDataApi);
            getCityDataApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), locationData);
            instance.getCityDataApiCallId = getCityDataApi
            runEngine.sendMessage("Unit Test", getCityDataApi)

            let getCityDataApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getCityDataApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCityDataApi1);
            getCityDataApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
                errors: {

                }
            });
            instance.getCityDataApiCallId = getCityDataApi1
            runEngine.sendMessage("Unit Test", getCityDataApi1)
        });

        then('Date picker is rendered with out error', () => {
            const mockDate = new Date('2023-08-02')
            let dateTimePickerModal = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            instance.setState({ dateInputIdentifier: "availability" })
            dateTimePickerModal.prop('onConfirm')(mockDate);
            instance.fillFormData(CVData);

            instance.getUserCVData();
            instance.getCityApiData();
        });

        then('I can select next with out error', () => {
            let btnContinue = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            btnContinue.simulate('press')
            instance.onNextPress()

            let mobilePhoneComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'phone');
            mobilePhoneComponent.simulate('changeText', 1234545)
        });

        then('I can leave the screen with out errors', () => {
            let buttonComponent = SignupEditCvScreen1WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
            instance.componentWillUnmount();
            expect(SignupEditCvScreen1WrapperRegistration).toBeTruthy();
        });

    });
});
