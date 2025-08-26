import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, ScrollView, TextInput,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import SignupEditCvScreenController from './SignupEditCvScreenController4'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController {
    // Customizable Area Start
    renderHeaderEditCv4 = () => {
        return (
            <View>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.HeaderImage} >
                    <View style={styles.headerViewStyle}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.bckArrow} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.headCenterLogo} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    /* istanbul ignore next */
    renderItemCountry(item:any) {
        return (
            <View style={styles.itemEditCV4}>
                <Text style={styles.textItemEditCV4}>{item.name}</Text>
            </View>
        );
    }

    /* istanbul ignore next */
    renderEditCvForm4 = () => {
        return (
            <View>
                <Text style={styles.editcvText4}>Edit CV</Text>
                {this.state.licenses.map((license: any, index: any) => {
                    if(!this.state.deletedIndexes.includes(index)){               
                    return (<View key={index}>
                        <View style={styles.editCVRow4}>
                            <Text style={styles.editCVTitle4}>License/Certificates of Competency</Text>
                            <View style={{ flex: 1 }} />
                            {(this.state.licenses.length - this.state.deletedIndexes.length) > 1 &&
                                <TouchableOpacity testID={`licenseItem${index}`} onPress={() => { this.removeItemLicense(index) }}>
                                    <AntDesign name="minuscircle" size={Scale(17)} color="black" />
                                </TouchableOpacity>
                            }
                        </View>
                        <Text style={styles.txtInputLabel}>Issuing Authority</Text>
                        <TextInput
                            testID={`authority_${index}`}
                            value={license.issue_authorithy}
                            placeholder='Name of Authority'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateLicenseField(index, 'issue_authorithy', text)}
                            style={styles.txtInput}
                        />
                        <Text style={styles.txtInputLabel}>Grade</Text>
                        <TextInput
                            testID={`grade_${index}`}
                            value={license.grade}
                            placeholder='Your grade'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateLicenseField(index, 'grade', text)}
                            style={styles.txtInput}
                        />
                        <Text style={styles.txtInputLabel}>License Number</Text>
                        <TextInput
                            testID={`numberid_${index}`}
                            value={license.number}
                            placeholder='Your license Number'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateLicenseField(index, 'number', text)}
                            style={styles.txtInput}
                        />
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateLabel}>Date of Issue</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectDateOfIssue_${index}`}
                                    onPress={() => this.setState({ selectDate: true, dateInputIdentifier: { index, field: 'issue_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateIcon} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.dateInputtxt}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={license.issue_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateLabel}>Date of Expiry</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectDateOfExpiry_${index}`}
                                    onPress={() => this.setState({ selectDate: true, dateInputIdentifier: { index, field: 'expiry_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateIcon} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.dateInputtxt}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={license.expiry_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateLabel}>Date Revalidated</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectDateOfRevalidated_${index}`}
                                    onPress={() => this.setState({ selectDate: true, dateInputIdentifier: { index, field: 'revalidate_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateIcon} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.dateInputtxt}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={license.revalidate_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        <Text style={styles.txtInputLabel}>Country of issue</Text>
                        <Dropdown
                            style={styles.dropdownEditCV4}
                            placeholderStyle={styles.placeholderStyleEditCV4}
                            selectedTextStyle={styles.selectedTextStyleEditCV4}
                            inputSearchStyle={styles.inputSearchStyleEditCV4}
                            iconStyle={styles.iconStyleEditCV4}
                            containerStyle={{ padding: Scale(15), width: '90%' }}
                            itemContainerStyle={{ padding: Scale(6) }}
                            search
                            dropdownPosition={'top'}
                            maxHeight={300}
                            labelField="name"
                            valueField="code"
                            searchPlaceholder="Search..."
                            value={license.issue_country_code}
                            placeholder="Enter Country of issue"
                            // placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateLicenseField(index, 'issue_country', text)}
                            // style={styles.txtInput}
                            data={this.state.issueCountryList}
                            onChange={(item) => {
                                this.updateLicenseField(index, 'issue_country', item.name)
                            }}
                            renderItem={this.renderItemCountry.bind(this)}
                        />
                    </View>
                )}})}
            </View>
        )
    }

    renderAddAnotherLicense = () => {
        return (
            <TouchableOpacity testID='addAnother' style={styles.addAnotherView} onPress={this.addAnotherLicense}>
                <View style={styles.addBtnStyle}>
                    <Image source={IMG_CONST.ADD_IMG} style={styles.pluseLogoImg} />
                </View>
                <Text style={styles.addTxt}>Add another</Text>
            </TouchableOpacity>
        )
    }

    renderNext = () => {
        return (
            <View style={styles.saveAndNextView}>
                <TouchableOpacity testID='btnContinue' style={styles.saveAndNextBtn} onPress={() => this.onNext()} >
                    <Text style={styles.saveAndNextTxt}>Save & Next</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderDatePicker = () => {
        return (
            <DateTimePickerModal
                testID='datePicker'
                isVisible={this.state.selectDate}
                mode="date"
                onConfirm={(date) => this.handleDateChange(date)}
                onCancel={() => this.setState({ selectDate: false })}
                minimumDate={this.getCalendarLimit().minimumDate}
                maximumDate={this.getCalendarLimit().maximumDate}
            />
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHeaderEditCv4()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()? 5: 0}
                   >
                <ScrollView style={styles.scrollstyleview} showsVerticalScrollIndicator={false} >
                    {this.renderEditCvForm4()}
                    {this.renderDatePicker()}
                    {this.renderAddAnotherLicense()}
                    {this.renderNext()}
                </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    scrollstyleview:{marginTop:Scale(-30),paddingTop:Scale(20)},
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    HeaderImage: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop: Scale(30),
        paddingBottom: Scale(20)
    },
    headerViewStyle: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    bckArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    headCenterLogo: {
        height: Scale(32),
        width: Scale(70)
    },
    txtInputLabel: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    addAnotherView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(18),
    },
    dateView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Scale(12)
    },
    dateText: {
        fontSize: Scale(12),
        fontWeight: '600',
        lineHeight: Scale(17.34),
        color: '#193441'
    },
    addBtnStyle: {
        height: Scale(20),
        width: Scale(20),
        borderRadius: Scale(12),
        borderWidth: 1,
        marginLeft: Scale(20),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'black'
    },
    pluseLogoImg: {
        height: Scale(17),
        width: Scale(17)
    },
    addTxt: {
        fontSize: Scale(12),
        fontWeight: '700',
        marginLeft: Scale(20),
        color: '#193441'
    },
    saveAndNextView: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: Scale(40)
    },
    saveAndNextBtn: {
        width: '90%',
        height: Scale(55),
        backgroundColor: '#3E606F',
        borderRadius: Scale(12),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(45)
    },
    saveAndNextTxt: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    txtInput: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6) },
    editCVTitle4: { fontSize: Scale(18), fontWeight: '700', color: '#193441' },
    dateInputView: {
        height: Scale(95),
        width: '90%',
        alignSelf: 'center',
        borderBottomWidth: 1,
        borderColor: '#193441',
    },
    dateLabel: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    dateIcon: {
        height: Scale(20),
        width: Scale(20),
        marginRight: Scale(6)
    },
    dateInputtxt: { padding: Scale(-8),color: "#193441" },
    editcvText4: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    editCVRow4: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: Scale(20),
        marginTop: Scale(20)
    },
    dropdownEditCV4: {
        marginTop: Scale(5),
        height: Scale(40),
        width: Scale(380),
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
        paddingHorizontal:Scale(10)
    },
    itemEditCV4: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemEditCV4: {
        flex: 1,
        fontSize: Scale(15.5),
    },
    placeholderStyleEditCV4: {
        fontSize: Scale(14.5),
        color:"#7B898D",
    },
    selectedTextStyleEditCV4: {
        fontSize: Scale(14),
    },
    iconStyleEditCV4: {
        width: 20,
        height: 20,
    },
    inputSearchStyleEditCV4: {
        height: 40,
        fontSize: Scale(15),
    },
})
// Customizable Area Start