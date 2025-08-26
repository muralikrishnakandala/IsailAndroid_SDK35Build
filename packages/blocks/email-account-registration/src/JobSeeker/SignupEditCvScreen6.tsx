import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, ScrollView, TextInput ,KeyboardAvoidingView} from 'react-native'
// Customizable Area Start
import React from 'react'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import SignupEditCvScreenController from './SignupEditCvScreenController6'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Dropdown } from 'react-native-element-dropdown';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController {
    // Customizable Area Start
    /* istanbul ignore next */
    renderHeadEditCv6 = () => {
        return (
            <View>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerStyle} >
                    <View style={styles.safeStyle}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.bckArrowStyle} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.headCenterImage} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    /* istanbul ignore next */
    renderItemVessel(item:any) {
        return (
            <View style={styles.itemEditCV}>
                <Text style={styles.textItemEditCV}>{item.label}</Text>
            </View>
        );
    }

    /* istanbul ignore next */
    renderEditCvForm6 = () => {
        return (
            <View style={{marginTop:Scale(20)}}>
                <Text style={styles.editcvText6}>Edit CV</Text>
                {this.state.workExperience.map((workExp: any, index: any) => {
                    if(!this.state.deletedIndexes.includes(index)){  
                        const errors = this.state.errors[index] || {};             
                    return (<View key={index}>
                        <View style={styles.editCVRow6}>
                            <Text style={styles.editCVTitle6}>Work Experience*</Text>
                            <View style={{ flex: 1 }} />
                            {(this.state.workExperience.length - this.state.deletedIndexes.length) > 1 &&
                                <TouchableOpacity testID={`workItem${index}`} onPress={() => { this.removeItemWork(index) }}>
                                    <AntDesign name="minuscircle" size={Scale(17)} color="black" />
                                </TouchableOpacity>
                            }
                        </View>
                        <Text style={styles.label}>Company</Text>
                        <TextInput
                            testID='company'
                            value={workExp.company}
                            placeholder='Name of company'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateWorkExperienceField(index, 'company', text)}
                            style={styles.txtInput}
                        />
                         {errors.company !== "" && <Text style={styles.errorTxt}>{errors.company}</Text>}
                        <Text style={styles.label}>Vessel Name</Text>
                        <TextInput
                            testID='vesselName'
                            value={workExp.vessel_name}
                            placeholder='Enter Vessel name'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateWorkExperienceField(index, 'vessel_name', text)}
                            style={styles.txtInput}
                        />
                         {errors.vessel_name !== "" && <Text style={styles.errorTxt}>{errors.vessel_name}</Text>}
                        <Text style={styles.label}>Vessel Type</Text>
                        <Dropdown
                            style={styles.dropdownEditCV4}
                            placeholderStyle={styles.placeholderStyleEditCV4}
                            selectedTextStyle={styles.selectedTextStyleEditCV4}
                            inputSearchStyle={styles.inputSearchStyleEditCV4}
                            iconStyle={styles.iconStyleEditCV4}
                            containerStyle={{ padding: Scale(15), width: '90%' }}
                            itemContainerStyle={{ padding: Scale(6) }}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            dropdownPosition={'bottom'}
                            placeholder="Select item"
                            searchPlaceholder="Search..."
                            value={workExp.vessel_type_value}
                            // placeholder='Enter Vessel type'
                            // placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateWorkExperienceField(index, 'vessel_type', text)}
                            // style={styles.txtInput}
                            data={this.state.vesselList}
                            onChange={(item) => {
                                this.updateWorkExperienceField(index, 'vessel_type', item.value)
                            }}
                            renderItem={this.renderItemVessel.bind(this)}
                        />
                         {errors.vessel_type !== "" && <Text style={styles.errorTxt}>{errors.vessel_type}</Text>}
                        <Text style={styles.label}>Vessel DWT</Text>
                        <TextInput
                            testID='vesselDmt'
                            value={workExp.vessel_dwt}
                            placeholder='Enter Vessel DWT'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateWorkExperienceField(index, 'vessel_dwt', text)}
                            style={styles.txtInput}
                        />
                         {errors.vessel_dwt !== "" && <Text style={styles.errorTxt}>{errors.vessel_dwt}</Text>}
                        <Text style={styles.label}>Vessel IMO</Text>
                        <TextInput
                            testID='vesselImo'
                            value={workExp.vessel_imo}
                            placeholder='Enter Vessel IMO'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateWorkExperienceField(index, 'vessel_imo', text)}
                            style={styles.txtInput}
                        />
                        <Text style={styles.label}>Position</Text>
                        <TextInput
                            testID='vesselPosition'
                            value={workExp.vessel_position}
                            placeholder='Enter position'
                            placeholderTextColor='#7B898D'
                            onChangeText={(text) => this.updateWorkExperienceField(index, 'vessel_position', text)}
                            style={styles.txtInput}
                        />
                         {errors.vessel_position !== "" && <Text style={styles.errorTxt}>{errors.vessel_position}</Text>}
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateInputLabel}>Service Period(From)</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID='selectFrom'
                                    onPress={() => this.setState({ pickDate: true, dateInputIdentifier: { index, field: 'start_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.selectDate1}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={workExp.start_date}
                                    editable={false}
                                />
                            </View>
                            {errors.start_date !== "" && <Text style={styles.errorTxt1}>{errors.start_date}</Text>}
                        </View>
                        <View style={styles.dateInputView}>
                            <Text style={styles.dateInputLabel}>Service Period(To)</Text>
                            <View style={styles.dateView}>
                                <TouchableOpacity
                                    testID='selectTo'
                                    onPress={() => this.setState({ pickDate: true, dateInputIdentifier: { index, field: 'end_date' } })}
                                >
                                    <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.selectDate1}
                                    placeholder='Select date'
                                    placeholderTextColor='#7B898D'
                                    autoCapitalize='none'
                                    value={workExp.end_date}
                                    editable={false}
                                />
                            </View>
                            {errors.end_date !== "" && <Text style={styles.errorTxt1}>{errors.end_date}</Text>}
                        </View>
                    </View>
                )}})}
            </View>
        )
    }

    addAnotherWorkExp = () => {
        return (
            <TouchableOpacity testID='addAnother' style={styles.addAnotherWorkExpView} onPress={() => { this.addAnotherWorkExpView() }}>
                <View style={styles.addView}>
                    <Image source={IMG_CONST.ADD_IMG} style={styles.pluseLogoImg} />
                </View>
                <Text style={styles.addtext}>Add another</Text>
            </TouchableOpacity>
        )
    }

    renderNextAndSave = () => {
        return (
            <View style={styles.continueView}>
                <TouchableOpacity testID='btnContinue' style={styles.continueButton} onPress={() => this.onContinue()} >
                    <Text style={styles.continueText}>Save & Next</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderDatePicker = () => {
        return (
            <DateTimePickerModal
                testID='datePicker'
                isVisible={this.state.pickDate}
                mode="date"
                onConfirm={(date) => this.handleDateChange(date)}
                onCancel={() => this.setState({ pickDate: false })}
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
                {this.renderHeadEditCv6()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()?5 : 0}
                   >
                <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    {this.renderEditCvForm6()}
                    {this.renderDatePicker()}
                    {this.addAnotherWorkExp()}
                    {this.renderNextAndSave()}
                </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    headScrollViewStyle: {marginTop:Scale(-30),paddingTop:Scale(20)},
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    errorTxt: {
        fontSize: Scale(12),
        color: 'red',
        marginHorizontal: Scale(20),
        top: Scale(7)
    },
    errorTxt1: {
        fontSize: Scale(12),
        color: 'red',
        top: Scale(7)
    },
    headerStyle: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop: Scale(30),
        paddingBottom: Scale(20)
    },
    safeStyle: {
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
    headCenterImage: {
        height: Scale(32),
        width: Scale(70)
    },
    label: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    addAnotherWorkExpView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(30),
    },
    dateView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Scale(12)
    },
    addView: {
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
    addtext: {
        fontSize: Scale(12),
        fontWeight: '700',
        marginLeft: Scale(20),
        color: '#193441'
    },
    continueView: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: Scale(40)
    },
    continueButton: {
        width: '90%',
        height: Scale(55),
        backgroundColor: '#3E606F',
        borderRadius: Scale(12),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(45)
    },
    continueText: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    txtInput: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6) },
    editCVTitle6: { fontSize: Scale(18), fontWeight: '700', color: '#193441' },
    dateInputView: {
        height: Scale(95),
        width: '90%',
        alignSelf: 'center',
        borderBottomWidth: 1,
        borderColor: '#193441',
    },
    dropdownEditCV4: {
        marginTop: Scale(5),
        height: Scale(40),
        width: Scale(380),
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
        paddingHorizontal: Scale(4)
    },
    placeholderStyleEditCV4: {
        fontSize: Scale(14.5),
        color: "#7B898D",
    },
    selectedTextStyleEditCV4: {
        fontSize: Scale(14),
    },
    inputSearchStyleEditCV4: {
        height: 40,
        fontSize: Scale(15),
    },
    iconStyleEditCV4: {
        width: 20,
        height: 20,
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
    selectDate1: {
        padding: Scale(-8),color: "#193441"
    },
    errorText: {
        fontSize: Scale(12),
        color: 'red',
        marginHorizontal: Scale(20),
        marginTop: Scale(2)
    },
    editcvText6: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    editCVRow6: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: Scale(20),
        marginTop: Scale(26)
    },
    dropdownEditCV: {
        marginTop: Scale(5),
        height: Scale(40),
        width: Scale(380),
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
    },
    itemEditCV: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemEditCV: {
        flex: 1,
        fontSize: Scale(15.5),
    },
    placeholderStyleEditCV: {
        fontSize: Scale(14.5),
    },
    selectedTextStyleEditCV: {
        fontSize: Scale(14),
    },
    iconStyleEditCV: {
        width: 20,
        height: 20,
    },
    inputSearchStyleEditCV: {
        height: 40,
        fontSize: Scale(15),
    },
})
// Customizable Area Start