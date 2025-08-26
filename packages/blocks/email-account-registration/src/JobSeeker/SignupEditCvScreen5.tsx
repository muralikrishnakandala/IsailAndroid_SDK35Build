import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, ScrollView, TextInput,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import SignupEditCvScreenController from './SignupEditCvScreenController5'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import AntDesign from 'react-native-vector-icons/AntDesign';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController {
    // Customizable Area Start
    renderHeadEditCv5 = () => {
        return (
            <View>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.safeImgStyle} >
                    <View style={styles.safViewStyle}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.bckArrowStyle} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.centerLogoImgStyle} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderForm5 = () => {
        return (
            <View>
                <Text style={styles.editcvText5}>Edit CV</Text>
                {this.state.stcwCourses.map((course: any, index: any) => {
                    if(!this.state.deletedIndexes.includes(index)){               
                    return (
                    <View key={index}>
                        <View style={styles.editCVRow5}>
                            <Text style={styles.editCVTitle5}>STCW and Value Added Courses</Text>
                            <View style={{ flex: 1 }} />
                            {(this.state.stcwCourses.length - this.state.deletedIndexes.length) > 1 &&
                                <TouchableOpacity testID={`courseItem${index}`} onPress={() => { this.removeItemCourse(index) }}>
                                    <AntDesign name="minuscircle" size={Scale(17)} color="black" />
                                </TouchableOpacity>
                            }
                        </View>
                        <Text style={styles.labelStyle}>STCW Course</Text>
                        <TextInput
                            testID={`course`}
                            value={course.stcw_course}
                            placeholder='Name of course'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateStcwCourseField(index, 'stcw_course', text)}
                            style={styles.txtInput}
                        />
                        <Text style={styles.labelStyle}>Certificate Number</Text>
                        <TextInput
                            testID={`certificatenumber`}
                            value={course.certificate_number}
                            placeholder='Your certificate number'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateStcwCourseField(index, 'certificate_number', text)}
                            style={styles.txtInput}
                        />
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateInputLabel}>Date of Issue</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectDateOfIssue`}
                                    onPress={() => this.setState({ toggleDatePicker: true, dateEntryIdentifier: { index, field: 'issue_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.selectDateTxt1}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={course.issue_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateInputLabel}>Date of Expiry</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectDateOfExpiry`}
                                    onPress={() => this.setState({ toggleDatePicker: true, dateEntryIdentifier: { index, field: 'expiry_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.selectDateTxt1}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={course.expiry_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        <Text style={styles.labelStyle}>Issuing Body</Text>
                        <TextInput
                            testID={`issuingBody`}
                            value={course.issuing_body}
                            placeholder='Name of issuing body'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateStcwCourseField(index, 'issuing_body', text)}
                            style={styles.txtInput}
                        />
                    </View>
                )}})}
            </View>
        )
    }

    addStcwCourse = () => {
        return (
            <TouchableOpacity testID='addAnother' style={styles.addStcwView} onPress={this.addStcwCourseView}>
                <View style={styles.addStcwCourseBtn}>
                    <Image source={IMG_CONST.ADD_IMG} style={styles.plusIconStyle} />
                </View>
                <Text style={styles.addStcwCourseTxt}>Add another</Text>
            </TouchableOpacity>
        )
    }

    renderSave = () => {
        return (
            <View style={styles.saveBtnView}>
                <TouchableOpacity testID='btnContinue' style={styles.savBtn} onPress={() => this.onNextPress()} >
                    <Text style={styles.savBtnTxt}>Save & Next</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderDatePicker = () => {
        return (
            <DateTimePickerModal
                testID='datePicker'
                isVisible={this.state.toggleDatePicker}
                mode="date"
                onConfirm={(date) => this.handleDateConfirm(date)}
                onCancel={() => this.setState({ toggleDatePicker: false })}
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
                {this.renderHeadEditCv5()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
                   >
                <ScrollView style={styles.headScroll} showsVerticalScrollIndicator={false} >
                    {this.renderForm5()}
                    {this.renderDatePicker()}
                    {this.addStcwCourse()}
                    {this.renderSave()}
                </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    headScroll:{marginTop:Scale(-30),paddingTop:Scale(20)},
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    safeImgStyle: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop: Scale(30),
        paddingBottom: Scale(20)
    },
    safViewStyle: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    bckArrowStyle: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    centerLogoImgStyle: {
        height: Scale(32),
        width: Scale(70)
    },
    labelStyle: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    addStcwView: {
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
    addStcwCourseBtn: {
        height: Scale(20),
        width: Scale(20),
        borderRadius: Scale(12),
        borderWidth: 1,
        marginLeft: Scale(20),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'black'
    },
    plusIconStyle: {
        height: Scale(17),
        width: Scale(17)
    },
    addStcwCourseTxt: {
        fontSize: Scale(12),
        fontWeight: '700',
        marginLeft: Scale(20),
        color: '#193441'
    },
    saveBtnView: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: Scale(40)
    },
    savBtn: {
        width: '90%',
        height: Scale(55),
        backgroundColor: '#3E606F',
        borderRadius: Scale(12),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(45)
    },
    savBtnTxt: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    txtInput: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6) },
    editCVTitle5: { fontSize: Scale(18), fontWeight: '700', color: '#193441' },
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
    selectDateTxt1: {
        padding: Scale(-8),color: "#193441"
    },
    editcvText5: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    editCVRow5: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: Scale(20),
        marginTop: Scale(26)
    }
})
// Customizable Area Start