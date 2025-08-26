import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, ScrollView, TextInput,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import SignupEditCvScreenController2 from './SignupEditCvScreenController2'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController2 {
    // Customizable Area Start
    renderHeader = () => {
        return (
            <View>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headImg} >
                    <View style={styles.headView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.backArrowStyleEditCV2} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.headLogoImg} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderItemEditCV2(item: any) {
        return (
            <View style={styles.itemEditCV2}>
                <Text style={styles.textItemEditCV2}>{item.name}</Text>
            </View>
        );
    }

    /* istanbul ignore next */
    renderEditCvForm2 = () => {
        return (
            <View>
                <Text style={styles.editcvText2}>Edit CV</Text>
                <Text style={styles.editCVTitle}>Indos, Passport and Visa Details</Text>
                <Text style={styles.labelText}>SID</Text>
                <TextInput
                    testID='sid'
                    value={this.state.sid}
                    placeholder='Your SID'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ sid: text })
                        this.saveFieldStorage('sid', text)
                    }}
                    style={styles.txtInput}
                />
                <Text style={styles.labelText}>Passport*</Text>
                <TextInput
                    testID='passport'
                    value={this.state.passport_number}
                    placeholder='Your passport number'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({
                            passport_number: text
                        })
                        this.saveFieldStorage('passport_number',text)
                    }}
                    style={styles.txtInput}
                />
                {this.state.errors.passport !== "" && <Text style={styles.errText}>{this.state.errors.passport}</Text>}
                <View style={styles.dateInputView}>
                    <Text style={styles.dateInputLabel}>Expiry</Text>
                    <View style={styles.dateView}>
                        <TouchableOpacity testID='selectExpiry' onPress={() => this.setState({ showCalendar: true, dateInputIdentifier: "expiry_date" })}>
                            <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.selectDateText}
                            placeholder='Select date'
                            placeholderTextColor='#7B898D'
                            autoCapitalize='none'
                            value={this.state.expiry_date}
                            editable={false}
                        />
                    </View>
                </View>
                <Text style={styles.labelText}>US Visa (C1/D)</Text>
                <TextInput
                    testID='USVisa'
                    value={this.state.us_visa}
                    placeholder='Visa Detail'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.saveFieldStorage('us_visa', text)
                        this.setState({ us_visa: text })
                    }}
                    style={[styles.txtInput,{marginTop:Scale(8)}]}
                />
                {this.state.seamanBookNumbers.map((seamanBook: any, index: any) => {
                    if (!this.state.deletedIndexes.includes(index)) {
                        return (<View key={index}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: Scale(22), marginHorizontal: Scale(20) }}>
                                <Text style={styles.subTitle}>Seaman Book Number</Text>
                                <View style={{ flex: 1 }} />
                                {(this.state.seamanBookNumbers.length - this.state.deletedIndexes.length) > 1 &&
                                    <TouchableOpacity testID={`seamanBookItem${index}`} onPress={() => { this.removeItem(index) }}>
                                        <AntDesign name="minuscircle" size={Scale(17)} color="black" />
                                    </TouchableOpacity>
                                }
                            </View>
                            <Text style={styles.labelText}>Number</Text>
                            <TextInput
                                testID={`seamanNumber_${index}`}
                                value={seamanBook.seamen_book_number}
                                placeholder='Your seaman number'
                                placeholderTextColor='#7B898D'
                                onChangeText={(text) => this.updateSeamanBookNumber(index, 'seamen_book_number', text)}
                                style={styles.txtInput}
                                maxLength={15}
                            />
                            <Text style={styles.labelText}>Place of Issue</Text>
                            <Dropdown
                                testID='DropDown'
                                style={styles.dropdownEditCV2}
                                placeholderStyle={styles.placeholderStyleEditCV2}
                                selectedTextStyle={styles.selectedTextStyleEditCV2}
                                inputSearchStyle={styles.inputSearchStyleEditCV2}
                                iconStyle={styles.iconStyleEditCV2}
                                containerStyle={{ padding: Scale(12), position: 'absolute', bottom: Scale(150), width: '90%' }}
                                itemContainerStyle={{ padding: Scale(4) }}
                                data={this.state.placeIssuesList}
                                search
                                maxHeight={350}
                                labelField="name"
                                valueField="code"
                                placeholder="Select item"
                                searchPlaceholder="Search..."
                                value={seamanBook.place_of_issue_code}
                                onChange={(item) => {
                                    this.updateSeamanBookNumber(index, 'place_of_issue', item.name)
                                }}
                                renderItem={this.renderItemEditCV2.bind(this)}
                            />
                            <View style={styles.dateInputView}>
                                <Text style={styles.dateInputLabel}>Date of Issue</Text>
                                <View style={styles.dateView}>
                                    <TouchableOpacity
                                        testID={`selectDateOfIssue_${index}`}
                                        onPress={() => this.setState({ showCalendar: true, dateInputIdentifier: { index, field: 'issue_date' } })}
                                    >
                                        <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                                    </TouchableOpacity>
                                    <TextInput
                                        style={styles.selectDateText}
                                        placeholder='Select date'
                                        placeholderTextColor='#7B898D'
                                        autoCapitalize='none'
                                        value={seamanBook.issue_date}
                                        editable={false}
                                    />
                                </View>
                            </View>
                            <View style={styles.dateInputView}>
                                <Text style={styles.dateInputLabel}>Date of Expiry</Text>
                                <View style={styles.dateView}>
                                    <TouchableOpacity
                                        testID={`selectExpiryDate_${index}`}
                                        onPress={() => this.setState({ showCalendar: true, dateInputIdentifier: { index, field: 'expiry_date' } })}
                                    >
                                        <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                                    </TouchableOpacity>
                                    <TextInput
                                        style={styles.selectDateText}
                                        placeholder='Select date'
                                        placeholderTextColor='#7B898D'
                                        autoCapitalize='none'
                                        value={seamanBook.expiry_date}
                                        editable={false}
                                    />
                                </View>
                            </View>
                        </View>)
                    }
                })}
            </View>
        )
    }
    addAnotherSeamanBookNo = () => {
        return (
            <TouchableOpacity testID='addAnother' style={styles.addAnotherSeamanBookNoView} onPress={this.addAnotherSeamanBookNoView}>
                <View style={styles.addAnotherSeamanBookNoBtn}>
                    <Image source={IMG_CONST.ADD_IMG} style={styles.plusImg} />
                </View>
                <Text style={styles.addAnotherSeamanBookNoTxt}>Add another</Text>
            </TouchableOpacity>
        )
    }

    renderContinue = () => {
        return (
            <View style={styles.nextView}>
                <TouchableOpacity testID='btnContinue' style={styles.nextBtn} onPress={() => this.onNextPress()} >
                    <Text style={styles.nextBtnTxt}>Save & Next</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderDatePicker = () => {
        return (
            <DateTimePickerModal
                testID='datePicker'
                isVisible={this.state.showCalendar}
                mode="date"
                onConfirm={(date) => this.handleDateChange(date)}
                onCancel={() => this.setState({ showCalendar: false })}
                maximumDate={this.getDatePickerLimit().maximumDate}
                minimumDate={this.getDatePickerLimit().minimumDate}
            />
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHeader()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
                   >
                <ScrollView style={styles.Scrollview} showsVerticalScrollIndicator={false} >
                    {this.renderEditCvForm2()}
                    {this.addAnotherSeamanBookNo()}
                    {this.renderContinue()}
                    {this.renderDatePicker()}
                </ScrollView></KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    Scrollview: {marginTop:(-30),paddingTop:Scale(20)},
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headImg: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop: Scale(30),
        paddingBottom: Scale(20)
    },
    headView: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    backArrowStyleEditCV2: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    headLogoImg: {
        height: Scale(32),
        width: Scale(70)
    },
    labelText: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    addAnotherSeamanBookNoView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(18),
    },
    dateView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Scale(12)
    },
    addAnotherSeamanBookNoBtn: {
        height: Scale(20),
        width: Scale(20),
        borderRadius: Scale(12),
        borderWidth: 1,
        marginLeft: Scale(20),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'black'
    },
    plusImg: {
        height: Scale(17),
        width: Scale(17)
    },
    addAnotherSeamanBookNoTxt: {
        fontSize: Scale(12),
        fontWeight: '700',
        marginLeft: Scale(20),
        color: '#193441'
    },
    nextView: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: Scale(40)
    },
    nextBtn: {
        width: '90%',
        height: Scale(55),
        backgroundColor: '#3E606F',
        borderRadius: Scale(12),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(45)
    },
    nextBtnTxt: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    txtInput: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6) },
    dateInputView: {
        height: Scale(95),
        width: '90%',
        alignSelf: 'center',
        borderBottomWidth: 1,
        borderColor: '#193441',
    },
    dateInputLabel: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    dateImg: {
        height: Scale(20),
        width: Scale(20),
        marginRight: Scale(6)
    },
    editCVTitle: { fontSize: Scale(18), fontWeight: '700', color: '#193441', marginHorizontal: Scale(20) },
    subTitle: { fontSize: Scale(18), fontWeight: '700', color: '#193441' },
    selectDateText: { padding: Scale(-8),color: "#193441" },
    errText: {
        fontSize: Scale(12),
        color: 'red',
        marginHorizontal: Scale(20),
        marginTop: Scale(2)
    },
    editcvText2: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    dropdownEditCV2: {
        marginTop: Scale(5),
        height: Scale(40),
        width: Scale(380),
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
        position: 'relative',
        paddingHorizontal:Scale(4)
    },
    placeholderStyleEditCV2: {
        fontSize: Scale(14.5),
        color: "#7B898D",
    },
    selectedTextStyleEditCV2: {
        fontSize: Scale(14),
    },
    inputSearchStyleEditCV2: {
        height: 40,
        fontSize: Scale(15),
    },
    iconStyleEditCV2: {
        width: 20,
        height: 20,
    },
    itemEditCV2: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemEditCV2: {
        flex: 1,
        fontSize: Scale(15.5),
    },
})
// Customizable Area Start