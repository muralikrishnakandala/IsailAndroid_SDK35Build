import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, ScrollView,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import SignupEditCvScreenController1 from './SignupEditCvScreenController1'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import { TextInput } from 'react-native-gesture-handler';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Dropdown } from 'react-native-element-dropdown';
// Customizable Area End
export default class SignupEditCvScreen1 extends SignupEditCvScreenController1 {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.HeaderStyle}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerImg} >
                    <View style={styles.editcvheaderstyle}>
                        <TouchableOpacity testID='btnGoBack' onPress={this.handleGoBackEditCV1} style = {{ width: "20%" }}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.headerbackarrow} />
                        </TouchableOpacity>
                        <View style = {{width:"60%", alignItems:"center",alignContent:"center"}}>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.editcvheadercenterlogo} />
                        </View>
                        <View style = {{width:"20%"}}>
                            <Text></Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }
    /* istanbul ignore next */
    renderItem(item:any) {
        return (
            <View style={styles.item}>
                <Text style={styles.textItem}>{item.name}</Text>
            </View>
        );
    }
    /* istanbul ignore next */
    renderCVForm = () => {
        return (
            <View style={styles.containerTop}>
                <Text style={styles.editcvText}>Edit CV</Text>
                <Text style={styles.labelText}>Bio*</Text>
                <TextInput
                    value={this.state.bio}
                    testID='bio'
                    placeholder='Your Bio'
                    multiline={true}
                    style={[styles.textInput, { maxHeight: Scale(100) }]}
                    onChangeText={(text) => {
                        this.handleSaveEditCV1Storage('bio', text)
                        this.setState({ bio: text })
                    }}
                />
                {this.state.errors.bio !== "" && <Text style={styles.errorTxt}>{this.state.errors.bio}</Text>}
                <Text style={styles.labelText}>First Name*</Text>
                <TextInput
                    testID='firstname'
                    value={this.state.firstName}
                    placeholder='Your first name'
                    placeholderTextColor='#7B898D'
                    style={styles.textInput}
                    onChangeText={(text) => {
                        this.handleSaveEditCV1Storage('first_name', text)
                        this.setState({ firstName: text })
                    }}
                />
                {this.state.errors.fname !== "" && <Text style={styles.errorTxt}>{this.state.errors.fname}</Text>}
                <Text style={styles.labelText}>Middle Name</Text>
                <TextInput
                    testID='middlename'
                    value={this.state.middleName}
                    placeholder='Your middle name'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.handleSaveEditCV1Storage('middle_name', text)
                        this.setState({ middleName: text })
                    }}
                    style={styles.textInput}
                />
                <Text style={styles.labelText}>Last Name*</Text>
                <TextInput
                    testID='lastname'
                    value={this.state.lastName}
                    placeholder='Your last name'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.handleSaveEditCV1Storage('last_name', text)
                        this.setState({ lastName: text })
                    }}
                    style={styles.textInput}
                />
                {this.state.errors.lname !== "" && <Text style={styles.errorTxt}>{this.state.errors.lname}</Text>}
                <Text style={styles.labelText}>Current Position/Rank*</Text>
                <TextInput
                    testID='rank'
                    value={this.state.position}
                    placeholder='Enter current position'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.handleSaveEditCV1Storage('rank', text)
                        this.setState({ position: text })
                    }}
                    style={styles.textInput}
                />
                {this.state.errors.rank !== "" && <Text style={styles.errorTxt}>{this.state.errors.rank}</Text>}
                <View style={styles.datePickerView}>
                    <Text style={styles.datePickerLabel}>Date Of Availability</Text>
                    <View style={styles.dateView}>
                        <TouchableOpacity testID='selectAvailabilityDate' onPress={() => this.setState({ openDatePicker: true, dateInputIdentifier: "availability" })}>
                            <Image source={IMG_CONST.CALENDER_IMG} style={styles.calenderImage} />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.selectDateTxt}
                            placeholder='Select date'
                            placeholderTextColor='#7B898D'
                            autoCapitalize='none'
                            value={this.state.dateOfAvailability}
                            editable={false}
                        />
                    </View>
                </View>
                <Text style={styles.labelText}>Email*</Text>
                <TextInput
                    testID='email'
                    value={this.state.email}
                    placeholder='youremail@here.com'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ email: text })
                        this.handleSaveEditCV1Storage("email", text)
                    }}
                    style={styles.textInput}
                />
                {this.state.errors.email !== "" && <Text style={styles.errorTxt}>{this.state.errors.email}</Text>}
                <Text style={styles.labelText}>Mobile Phone*</Text>
                <TextInput
                    testID='phone'
                    value={this.state.mobilePhone}
                    placeholder='Enter Your Phone Number'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ mobilePhone: text })
                        this.handleSaveEditCV1Storage("full_phone_number", text)
                    }}
                    maxLength={16}
                    style={styles.textInput}
                />
                {this.state.errors.mobile !== "" && <Text style={styles.errorTxt}>{this.state.errors.mobile}</Text>}
                <View style={styles.datePickerView}>
                    <Text style={styles.datePickerLabel}>Date Of Birth*</Text>
                    <View style={styles.dateView}>
                        <TouchableOpacity testID='selecttBirthdate' onPress={() => this.setState({ openDatePicker: true, dateInputIdentifier: "dob" })}>
                            <Image source={IMG_CONST.CALENDER_IMG} style={styles.calenderImage} />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.selectDateTxt}
                            placeholder='Select date'
                            placeholderTextColor='#7B898D'
                            autoCapitalize='none'
                            value={this.state.dateOfBirth}
                            editable={false}
                        />
                    </View>
                </View>
                {this.state.errors.dob !== "" && <Text style={styles.errorTxt}>{this.state.errors.dob}</Text>}

                <Text style={styles.labelText}>Place of Birth*</Text>
                <TextInput
                    testID='placeOfBirth'
                    value={this.state.placeOfBirth}
                    placeholder='Your place of birth'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ placeOfBirth: text })
                        this.handleSaveEditCV1Storage("place_of_birth", text)
                    }}
                    style={styles.textInput}
                />
                {this.state.errors.pob !== "" && <Text style={styles.errorTxt}>{this.state.errors.pob}</Text>}
                <View>
                    <Text style={styles.labelText}>Nationality*</Text>
                    <Dropdown
                        testID='nationality'
                        style={styles.dropdownOfNation}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        containerStyle={{ padding: Scale(12), width: '90%' }}
                        itemContainerStyle={{ padding: Scale(7) }}
                        data={this.state.nationalityList}
                        search
                        dropdownPosition='top'
                        maxHeight={300}
                        labelField="name"
                        valueField="value"
                        placeholder="Your nationality"
                        searchPlaceholder="Search..."
                        value={this.state.nationality}
                        onChange={(item:any) => {
                            this.setState({ nationality: item.value });
                            this.handleSaveEditCV1Storage("nationality", item.value )
                        }}
                        renderItem={this.renderItem.bind(this)}
                    />
                    {this.state.errors.nationality !== "" && <Text style={styles.errorTxt}>{this.state.errors.nationality}</Text>}
                </View>
                <View>
                    <Text style={styles.labelText}>Current Location(City)*</Text>
                    <TextInput
                        testID='city'
                        value={this.state.city}
                        placeholder="Your city"
                        placeholderTextColor='#7B898D'
                        onChangeText={(text) =>this.setState({ city: text })}
                        style={styles.textInput}
                    />

                    {this.state.errors.city !== "" && <Text style={styles.errorTxt}>{this.state.errors.city}</Text>}
                </View>
                <View>
                    <Text style={styles.labelText}>Nearest Int. Airport*</Text>
                    <Dropdown
                         
                        testID='DropDown'
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        containerStyle={{ padding: Scale(15), width: '90%' }}
                        itemContainerStyle={{ padding: Scale(7) }}
                        data={this.state.airportList}
                        dropdownPosition="top"
                        search
                        maxHeight={300}
                        labelField="name"
                        valueField="value"
                        placeholder="Select item"
                        searchPlaceholder="Search..."
                        value={this.state.nearest_intl_airport}
                        onChange={(item) => {
                            this.handleSaveEditCV1Storage("nearest_intl_airport", item.value )
                            this.setState({ nearest_intl_airport: item.value });
                        }}
                        renderItem={this.renderItem.bind(this)}
                    />
                    {this.state.errors.airport !== "" && <Text style={styles.errorTxt}>{this.state.errors.airport}</Text>}
                </View>
            </View>
        )
    }

    renderContinue = () => {
        return (
            <View style={styles.continueViewEditCv1}>
                <TouchableOpacity testID='btnContinue' style={styles.continueBtnEditCv1} onPress={() => this.onNextPress()} >
                    <Text style={styles.continueTxtEditCv1}>Save & Next</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderDatePicker = () => {
        const { dateInputIdentifier } = this.state;
        let maximumDate = null;
        let minimumDate = null;

        if (dateInputIdentifier === "dob") {
            maximumDate = new Date();
        } else if (dateInputIdentifier === "availability") {
            minimumDate = new Date();
        }
        return (
            <DateTimePickerModal
                testID='datePicker'
                isVisible={this.state.openDatePicker}
                mode="date"
                maximumDate={maximumDate}
                minimumDate={minimumDate}
                onConfirm={(date) => this.handleDateChange(date)}
                onCancel={() => this.setState({ openDatePicker: false })}
            />
        )
    }
    textInput: React.RefObject<TextInput> | TextInput | null = React.createRef();
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHead()}
                <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={this.isPlatformiOS()? 'padding' : undefined} 
                keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
            >
                <ScrollView showsVerticalScrollIndicator={false}>
                    {this.renderCVForm()}
                    {this.renderContinue()}
                    {this.renderDatePicker()}
                </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    HeaderStyle :{marginBottom:Scale(-25)},
    containerTop:{paddingTop:Scale(30)},
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerImg: {
         height: Scale(170),
              width: "100%",
              borderBottomLeftRadius: Scale(24),
              borderBottomRightRadius: Scale(24),
              justifyContent: "center",
              paddingTop: Scale(40),
              paddingBottom: Scale(24),
    },
    editcvheaderstyle: {
        flexDirection: "row",
               alignItems: "center",
               justifyContent: "space-between",
               marginTop: Scale(-30),
               marginHorizontal: Scale(20),
               paddingHorizontal: Scale(14),
               borderBottomLeftRadius: Scale(24),
               borderBottomRightRadius: Scale(24),
    },
    headerbackarrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    editcvheadercenterlogo: {
        height: Scale(32),
        width: Scale(70)
    },
    editcvText: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    labelText: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    dateView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Scale(12)
    },
    continueViewEditCv1: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: Scale(40)
    },
    continueBtnEditCv1: {
        width: '90%',
        height: Scale(55),
        backgroundColor: '#3E606F',
        borderRadius: Scale(12),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(45),
    },
    continueTxtEditCv1: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    textInput: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6), marginTop:Scale(10) },
    datePickerView: {
        height: Scale(95),
        width: '90%',
        alignSelf: 'center',
        borderBottomWidth: 1,
        borderColor: '#193441',
    },
    datePickerLabel: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    calenderImage: {
        height: Scale(20),
        width: Scale(20),
        marginRight: Scale(6)
    },
    selectDateTxt: { padding: Scale(-8),color: "#193441" },
    errorTxt: {
        fontSize: Scale(12),
        color: 'red',
        marginHorizontal: Scale(20),
        marginTop: Scale(2)
    },
    item:{
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItem:{
        flex: 1,
        fontSize: Scale(15.5),
    },
    dropdown: {
        height: Scale(50),
        width: Scale(373),
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
        position: 'relative'
    },
    dropdownOfNation: {
        height: Scale(50),
        width: Scale(373),
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
        position: 'relative',
    },
    placeholderStyle: {
        fontSize: Scale(14.5),
        color: "#7B898D",
    },
    selectedTextStyle: {
        fontSize: Scale(14),
    },
    inputSearchStyle: {
        height: 40,
        fontSize: Scale(15),
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
})
// Customizable Area Start
