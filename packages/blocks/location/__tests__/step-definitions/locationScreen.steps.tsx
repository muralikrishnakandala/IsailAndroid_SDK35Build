//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import React from "react";
import LocationScreen from "../../src/LocationScreen"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "LocationScreen"
}

const resposeofApi = {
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
        "Antalya, Turkey"
    ]
}

const responceOfApiError = {
    errors: "error find"
}

const resposeofPatchApi = {
    "data": {
        "id": "1516",
        "type": "account",
        "attributes": {
            "activated": true,
            "country_code": "91",
            "user_location": "Mumbai, India",
            "email": "hellobro11@gmail.com",
            "first_name": "Shubham",
            "full_phone_number": "+917007104052",
            "last_name": "Mishra",
            "phone_number": "7007104052",
            "type": "EmailAccount",
            "created_at": "2023-11-06T08:44:19.537Z",
            "updated_at": "2023-12-12T08:56:37.427Z",
            "device_ids": [
                "",
                "e_v95fZcQ--mqNXvR-c8gh:APA91bHM_hHZi326givJD0LQZiIW9QRF93s97x15XO3tloAQU0SmVNQsTOmB87JetW6iYmOmpeZSdRv8hMQ4oViOzL7XsRqdSyzdSR_9l1Bnl1gEo66k2b2ZeyeyOHh9U8BNW7scetZh",
                "ccQl0MRPTVeF_o4-IweH_g:APA91bGXIJ__90Pjg2nC7SihG2v_wwCNG2zEH3vU9WI4Pziu1PVUlGD_JW_nFvH6XG1A8yatAbvxhTAEr7URUS1ek5tF-VhbfkTxjR66oR0TddkbJ_XaHfF-jyXgdkQvBgGqKslB5KJi",
                "cZf007YdSg2Ixt1395GuQB:APA91bGgi0b0h6TnvAfJj1qf8YR-w0WahMPh2lkbskl7Kr0TxtPvTkw1EFDINd8_3oHo-6GdnTbmXqf6VbXU617d0wEXpV7SdLdJbX1CaXDwpg9gCs29XiFUa62wsbLuG6Fqao5ul9IQ",
                "fL9cxu5ZQ-qt5kCe5ZjCbo:APA91bEc2QB3ta9AjtAy6ThtcMun6FTNKSTGXIZ-iRCPxTDSElRCdWqbVYkqtM4zjOOeRooUkrEOssVXLV9-snkivWUpfVDsWZkp0wUV4-tGx_GnLj1MraGLKWv02bAuYTuO8ZZD7NRA",
                "eve6xbxiQjej6M6Wpfyo3g:APA91bF6njSBqwtAFR_Bneywh3TAKegKT2IZkh2lwXYHiQnmlWuB24S8JcCs9bRmggdpXnhmd0pYTNe8S-PWPiuhJP2fuPTRY7vU7FdkwXV-pT1FitVKe6eaoHt8_kZ_5jZmVDOhJeWk",
                "e-mC4cn-R6O-8qsWvUq326:APA91bFJtRoJ5Lf9hb0EG7MtxP-T4iBIACCC_C32m9XLfkVVJ_J7qNY8XfL7UZirZDts5fWxp1PNf_hXFPIIHiaDrK4ZKUrVJGkHrnuw1PW2hhc1I4ORFHxy60fxaw05JY8EV9oIuGcQ",
                "eftbuLvRR9eS28n6DrUx0r:APA91bHNB3fEUKbVHToeVJM2hsuWcOC0ju27KQKypGAZ7y34yGs0FOWzourQnQQompD0s5lXGt0x32LHDZxAnt6DgEKBmfAjX-nwQX2PCENOvIVFZhdwyIn9bbJyIwyfopzpRrlwC6bf",
                "cDgWvRHlRGeoToHbjn8qpA:APA91bHUqCTXAPYCdX1MCdg0UaHeUamuDbRk7DNkMkIyaRT0kT-KGu1rdl09Z0SoF5z7dOL1ehMYT88JUZ7-OvDkl71IdFrkuXJwOElnoT0EOHNNaCWkBBk9_J3X5-n3uHMQnhLnoNqo",
                "cmo9YgbUS5q9qpZQGqCkMC:APA91bGzTiA9V--hiJe5-f0pB2vDR1Od3h3Sl0DStUSKkGZx5EU2eNDqWpwEuw8h2dPssra2H_-fal-k05r55WnTtZESorzJAEAYXB5jxZgb9DuqQJEtEaSIgYNCXhkjd014SMJvmKt6",
                "cacb4q9EQ2ie4QzK7F8v-v:APA91bElOMr7f00NnCE92kG9aUS2jBB-twQ3mgDiztsJOXpjNl79vQcqQi-gLxZLeRP_ZJkf-XxrL42SbXsY7J9Dy2KjNFeIfLjGA7HAjt1EHnS5Gc9VszX6g4PaZzKxHssouM7esGVV",
                "fI9M250dQaawkpVo2JXdnR:APA91bF7-0Fs_xBSI3078jQg5LtCcjTjvYvErt3PFQlvlDWEO5UIywm-8TWppVPfo47GL6H8AwGEJO1XhQfd-cReoGqKNwvcAulqff7NGkEWZSJALOcEFcrJjCtT-YgievT6q5G8Zqp7",
                "cUM7-p1dTwyN_q3ZvzGnkF:APA91bEBflZv7G-7zcNnjRhIvGNm8SHS_Yywb2PFrTdvncObuIndWVlx0rC1Ir4x8izSjLBumi-5Qhru_ihy93rzw4WjMpUgV9W4bWj_Yru0lK838ok40j7zmjXF6umf_erY85kTOuJL",
                "fC1_cVWuQFiDML41q2ADVe:APA91bHDSxJqVnFPaydf_WDO1-9g3zf5k0yRz6n7GxLrOT9-SuDitglBRSGaQtF8bvlxSHf3b-6_D5e5PYmcfh4L_b9fNRf6II7rmVl5qu30-_bwKOh1UGKH2O4wFyJPfi6ClnpM1QoC",
                "cdku5rGcTXWC2EwQc9Li-G:APA91bF0A0AWhBGapB1JD5epAVd6Ko0DMyR49LYjIjfe60Ff-1AtM2M6ZiFqfadu0yTE5_vvgiqpCsq4S3oxbFwy2RE1bB6VGAMhAZPfZJDlsHBEHlap7J_IaMNom3OVnCX54pwyyZ2j",
                "csM675bxR9yQiy697PSsy0:APA91bGcKM-866IOF2NNILXkxpT6uZ7HXBsMqG9efyJD5BNAynWDmAdHIx1GzBe2ThPm6mx5nNDsN1BGbNWn9JjjUEN7bvidNcK9EtxOugzu1SYstI6SNwsQSDTWx4XdbchICKvQ6HlK",
                "fxOscbCpSoy3dK3ZhlR7pE:APA91bHJhYahf2u6fhV7DwhWFg_FaG3El_Z5a-IfQUa8sEm32wOHlW76yW9bMvxdyjHHnb-D7La9TJd9BtXgGkeJ0iLoz3RWUsVyeovAkJV405mtFDz01uuZx9qjLybPZxDgU4S_rvrS",
                "cNu9qCpQQBGlsz1RgUV7Y3:APA91bECRIAWiT11T3rdZ-a2ws8aqXWmwNnd5OTIL_E221hc53p1vHwr9dNwwRYstpjcH6dh3nGSmrwX2YxGdAjxXKbmGYt07m7RXXvm_lBcVg6HRdnLIepwo6YSPnbaptkbxwhMK9r4",
                "fsqADzjsQsqVeNXaf2tvXt:APA91bEiHVubvjT0Obvll-AVJCrjK79BQXWeeRwyOXtO8Vih0J-udoncIRru8J4Z5fZeEWClKAtvfWNqs5yVI-RIfmy0XPFOKhjbzP7IP-Q8EwcCkV4NdzfFJDe_3wi5W1A0H5HtC_Vx",
                "dRTGOqPwQ2m-9xL0RP3UQ-:APA91bHoWHRWzdQIzORYTLmtFCgsZj38HX5Mgt4QkuR_FUFA696jUuXPVs8pvcdgjDEbaJexbaD0ZbcVq-A5zKvNvv-JqwApZTKI4wEHRenTz-r8YKLWdHOzPTzft9j-LAEKftus99fD",
                "f1VN8sSrQQ6RNzhUERkwR2:APA91bGwZueykWTkVna3How1ry_A5sFb322qANsFJvM_CuFbinvThPokMlq3xsN2p5YQFu_MJLnuSDNiKVhhcIxJ-VSJsRuYUSWxA-cBEphKXpWzwbaLskP6mDDZsDdXAI7ouWlADOXF",
                "ctsK98eIRoCAV7Mgy0ScqS:APA91bG3G7gb0GZq_BkupiT1PwGzwYyV6gSWAHlEjSbMxdEmz73SjpEnxVo0sSowLkwzTXxECtFf5iyt3BWNCjlq4QS6VhcZy_zdxpzGmbh61_xkdlUsFU7eWcDAn5m_rm2tiR0XxHPa"
            ],
            "unique_auth_id": "os0Ob4bbvaC3pOImBA5auQtt"
        }
    }
}

const feature = loadFeature('./__tests__/features/LocationScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to LocationScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: LocationScreen;

        given('I am a User loading LocationScreen', () => {
            exampleBlockA = shallow(<LocationScreen {...screenProps} />);
        });

        when('I navigate to the LocationScreen', () => {
            instance = exampleBlockA.instance() as SettingsScreen
        });

        then('LocationScreen will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            const item = {
                id: "1",
                value: "LA, USA"
            }
            const locationFlastList = exampleBlockA.find({
                testID: "locationFlastList",
            });
            locationFlastList.props().renderItem({ item: item });
            locationFlastList.props().keyExtractor({ id: "1" });

            const candidateListSearchBar = exampleBlockA.find({ testID: "candidateListSearchBar" });
            candidateListSearchBar.props().onChangeText("test");
        });

        then('I can select the button with with out errors', () => {
            const LocationBody = {

            }
            const tokenMsg: Message = new Message(
                getName(MessageEnum.SessionResponseMessage)
            )
            tokenMsg.addData(getName(MessageEnum.SessionResponseToken), 'TOKEN')
            tokenMsg.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                LocationBody
            )
            runEngine.sendMessage('Unit Test', tokenMsg)

            const msgLocationsAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgLocationsAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgLocationsAPI.messageId);
            msgLocationsAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                MessageEnum.RestAPIResponceSuccessMessage ? resposeofApi : responceOfApiError

            );
            instance.LocationApiCallId = msgLocationsAPI.messageId
            runEngine.sendMessage("Unit Test", msgLocationsAPI)

            const msgLocationsPatchAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgLocationsPatchAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgLocationsPatchAPI.messageId);
            msgLocationsPatchAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                resposeofPatchApi
            );
            instance.LocationPatchApiCallId = msgLocationsPatchAPI.messageId
            runEngine.sendMessage("Unit Test", msgLocationsPatchAPI)
            const errors = "errorValue"
            instance.LocationErrorCallBack(errors)

            const responseJson = {
                errors: "Your Location is already Updated"
            }
            const responseSearch = {
                error: "No Location found with this Name"
            }
            const apiRequestCallId = "requestOfApi"
            instance.LocationPatchSuccefullCallBack(responseJson)
            instance.LocationSuccefullCallBack(resposeofApi)
            instance.LocationSearchSuccefullCallBack(responseSearch)
            instance.LocationApiCall("text")
            instance.handleApiErrorCallback(apiRequestCallId, responseJson)
            const mockLocationErrorCallBack = jest.fn();
            instance.LocationErrorCallBack = mockLocationErrorCallBack;
            instance.handleApiErrorCallback(apiRequestCallId, responseJson);

            instance.receive(resposeofApi);
            expect(mockLocationErrorCallBack).toHaveBeenCalledWith(responseJson);
        });

        then('I can leave the screen with out errors', () => {
            const btnLocationGoback = exampleBlockA.find({
                testID: "btnLocationGoback",
            });
            btnLocationGoback.simulate("press")
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});
