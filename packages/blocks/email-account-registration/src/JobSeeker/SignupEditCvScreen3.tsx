import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, ScrollView, TextInput,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import SignupEditCvScreenController3 from './SignupEditCvScreenController3'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import AntDesign from 'react-native-vector-icons/AntDesign';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController3 {
    // Customizable Area Start
    renderTopView = () => {
        return (
            <View style={styles.jobSeekerCVSafeareaview}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headBgImg} >
                    <View style={styles.headViewStyle}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()}  style = {{width:"20%"}} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.backIcon} />
                        </TouchableOpacity>
                        <View style = {{width:"60%", alignItems:"center",alignContent:"center"}}>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.centerLogo} />
                        </View>
                        <View style = {{width:"20%"}}>
                            <Text></Text>
                        </View>
                    </View>
                </ImageBackground>
             </View>
        )
    }

    renderEditCvForm3 = () => {
        return (
            <View>
                <Text style={styles.editcvText3}>Edit CV</Text>
                {this.state.qualifications.map((qualification: any, index: any) => {
                    if(!this.state.deletedIndexes.includes(index)){    
                        const errors = this.state.errors[index] || {};
                    return (
                    <View key={index} style={{ marginTop: Scale(20) }}>
                        <View style={styles.editCVRow}>
                            <Text style={styles.editCVTitle3}>Professional Academic Qualifications*</Text>
                            <View style={{ flex: 1 }} />
                            {(this.state.qualifications.length - this.state.deletedIndexes.length) >1 &&
                            <TouchableOpacity testID={`qualificationItem${index}`} onPress={() => { this.removeItemQualification(index) }}>
                                <AntDesign name="minuscircle" size={Scale(17)} color="black" />
                            </TouchableOpacity>
                            }
                        </View>
                        <Text style={styles.inputLabelTxt}>Course*</Text>
                        <TextInput
                            testID={`course_${index}`}
                            value={qualification.course}
                            placeholder='Your course'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateQualification(index, 'course', text)}
                            style={styles.editCV3TextInput}
                        />
                        {errors.course !== "" && <Text style={styles.errorTxt}>{errors.course}</Text>}
                        <Text style={styles.inputLabelTxt}>Institution*</Text>
                        <TextInput
                            testID={`institution_${index}`}
                            value={qualification.institution}
                            placeholder='Your institute'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateQualification(index, 'institution', text)}
                            style={styles.editCV3TextInput}
                        />
                        {errors.institution !== "" && <Text style={styles.errorTxt}>{errors.institution}</Text>}

                        <Text style={styles.inputLabelTxt}>Qualification*</Text>
                        <TextInput
                            testID={`qualification_${index}`}
                            value={qualification.qualification}
                            placeholder='Your qualification'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateQualification(index, 'qualification', text)}
                            style={styles.editCV3TextInput}
                        />
                         {errors.qualification !== "" && <Text style={styles.errorTxt}>{errors.qualification}</Text>}

                        <Text style={styles.inputLabelTxt}>Grade*</Text>
                        <TextInput
                            testID={`grade_${index}`}
                            value={qualification.grade}
                            placeholder='Your grade'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateQualification(index, 'grade', text)}
                            style={styles.editCV3TextInput}
                        />
                         {errors.grade !== "" && <Text style={styles.errorTxt}>{errors.grade}</Text>}

                        <View style={styles.dateEntryView}>
                            <Text style={styles.dateEntryLabel}>From*</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectFrom_${index}`}
                                    onPress={() => this.setState({ displayDatePicker: true, dateInputIdentifier: { index, field: 'start_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.calenderImg} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.selectDate}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={qualification.start_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        {errors.start_date !== "" && <Text style={styles.errorTxt}>{errors.start_date}</Text>}
                        
                        
                        <View style={styles.dateEntryView}>
                            <Text style={styles.dateEntryLabel}>To*</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID={`selectTo_${index}`}
                                    onPress={() => this.setState({ displayDatePicker: true, dateInputIdentifier: { index, field: 'end_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.calenderImg} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.selectDate}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={qualification.end_date}
                                    editable={false}
                                />
                            </View>
                        </View>
                        {errors.end_date !== "" && <Text style={styles.errorTxt}>{errors.end_date}</Text>}
                    </View>
                )}})}
            </View>
        )
    }

    addAnotherAcademicQualificationView = () => {
        return (
            <TouchableOpacity testID='addAnother' style={styles.addAnotherView} onPress={this.addAnotherAcademicQualification}>
                <View style={styles.addImgStyle}>
                    <Image source={IMG_CONST.ADD_IMG} style={styles.pluseLogoImg} />
                </View>
                <Text style={styles.addAnotherTxt}>Add another</Text>
            </TouchableOpacity>
        )
    }

    renderContinue = () => {
        return (
            <View style={styles.saveView}>
                <TouchableOpacity testID='btnContinue' style={styles.saveBtn} onPress={() => this.onNextPress()} >
                    <Text style={styles.saveTxt}>Save & Next</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderDatePicker = () => {
        return (
            <DateTimePickerModal
                testID='datePicker'
                isVisible={this.state.displayDatePicker}
                mode="date"
                onConfirm={(date) => this.handleDateChange(date)}
                onCancel={() => this.setState({ displayDatePicker: false })}
                maximumDate={new Date()}
            />
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderTopView()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
                   >
                <ScrollView style={styles.scrollviewStyle}showsVerticalScrollIndicator={false} >
                    {this.renderEditCvForm3()}
                    {this.addAnotherAcademicQualificationView()}
                    {this.renderDatePicker()}
                    {this.renderContinue()}
                </ScrollView></KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
  scrollviewStyle: { marginTop: Scale(-30), paddingTop: Scale(20) },
  keyboardContainer: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: "#FFFCF7",
  },
  jobSeekerCVSafeareaview: { marginBottom: Scale(-25) },
  headBgImg: {
    height: Scale(170),
    width: "100%",
    borderBottomLeftRadius: Scale(24),
    borderBottomRightRadius: Scale(24),
    justifyContent: "center",
    paddingTop: Scale(40),
    paddingBottom: Scale(24),
  },
  headViewStyle: {
    flexDirection: "row",
    height: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Scale(-30),
    marginHorizontal: Scale(20),
    paddingHorizontal: Scale(14),
    borderBottomLeftRadius: Scale(24),
    borderBottomRightRadius: Scale(24),
  },
  backIcon: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#FCFFF5",
    resizeMode: "contain",
  },
  centerLogo: {
    height: Scale(32),
    width: Scale(70),
  },
  inputLabelTxt: {
    fontSize: Scale(14),
    fontWeight: "700",
    marginLeft: Scale(20),
    marginTop: Scale(30),
    lineHeight: Scale(19.07),
    color: "#193441",
  },
  addAnotherView: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Scale(18),
  },
  dateView: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Scale(12),
  },
  addImgStyle: {
    height: Scale(20),
    width: Scale(20),
    borderRadius: Scale(12),
    borderWidth: 1,
    marginLeft: Scale(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "black",
  },
  errorTxt: {
    fontSize: Scale(12),
    color: "red",
    marginHorizontal: Scale(20),
    marginTop: Scale(2),
  },
  pluseLogoImg: {
    height: Scale(17),
    width: Scale(17),
  },
  addAnotherTxt: {
    fontSize: Scale(12),
    fontWeight: "700",
    marginLeft: Scale(20),
    color: "#193441",
  },
  saveView: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: Scale(40),
  },
  saveBtn: {
    width: "90%",
    height: Scale(55),
    backgroundColor: "#3E606F",
    borderRadius: Scale(12),
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginTop: Scale(45),
  },
  saveTxt: {
    fontSize: Scale(18),
    fontWeight: "400",
    color: "#fff",
  },
  editCV3TextInput: {
    marginHorizontal: Scale(20),
    borderBottomColor: "#193441",
    borderBottomWidth: Scale(1),
    paddingVertical: Scale(6),
  },
  dateEntryView: {
    height: Scale(95),
    width: "90%",
    alignSelf: "center",
    borderBottomWidth: 1,
    borderColor: "#193441",
  },
  dateEntryLabel: {
    fontSize: Scale(14),
    fontWeight: "700",
    marginTop: Scale(30),
    lineHeight: Scale(19.07),
    color: "#193441",
  },
  calenderImg: {
    height: Scale(20),
    width: Scale(20),
    marginRight: Scale(6),
  },
  editCVTitle3: { fontSize: Scale(18), fontWeight: "700", color: "#193441" },
  selectDate: { padding: Scale(-8), color: "#193441" },
  editcvText3: {
    fontSize: Scale(32),
    fontWeight: "700",
    lineHeight: Scale(42.66),
    marginLeft: Scale(20),
    color: "#193441",
  },
  editCVRow: {
    marginHorizontal: Scale(20),
    marginTop: Scale(20),
    flexDirection: "row",
    alignItems: "center",
  },
});
// Customizable Area Start