//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, ImageBackground, Image, TextInput, ScrollView, ActivityIndicator,
    KeyboardAvoidingView,
} from "react-native";
import Scale from "../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "./assets";
import * as helpers from "../../../framework/src/Helpers"
// Customizable Area End

import EditProfileController, {
    Props,
} from "./EditProfileController";

export default class EditProfile extends EditProfileController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    // Customizable Area Start
    renderRecEditImageProfile = () => {
        /* istanbul ignore next */
        if (this.state.profileImg?.uri) {
          return { uri: this.state.profileImg?.uri };
        } else if (this.state.profileImg) {
          return { uri: this.state.profileImg };
        } else {
          return IMG_CONST.profilePic;
        }
      }
    // Customizable Area End

    renderHeader = () => {
        return (
            <View style={styles.renderHeaderMain}>
                <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss}>
                    <View style={{ height: Scale(100), width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'center', paddingTop:Scale(50), marginBottom:Scale(30)}}>
                        <TouchableOpacity style={{ top: Scale(4), right: Scale(15) }} testID={"btnGoAbout"} onPress={() => this.props.navigation.goBack()} style = {{width:"20%"}}>
                            <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                        </TouchableOpacity>
                        <View style = {{ width: "60%", alignItems: "center", alignContent: "center" }}>
                        <Text style={{ fontSize: Scale(24), fontWeight: "700", color: '#FCFFF5' }}>Edit Profile</Text>
                        </View>
                        <View style={{ width: "20%"}}>
                        <Text></Text>
                        </View>
                    </View>
            
                    {(this.state.isLoading ? <ActivityIndicator size={"small"} color='red' style={{ right: Scale(5), zIndex: 999 }} />
                        : <Image source={this.renderRecEditImageProfile()} style={ [styles.profilePicImage,{ height: this.state.profileImage ? Scale(75) :Scale(75), width: this.state.profileImage ? Scale(75) :Scale(75)}]} />)}
                    <TouchableOpacity onPress={() => this.edtiProfileImage()} style={{ zIndex: 999, height: Scale(30), width: Scale(30), alignSelf: 'center', backgroundColor: '#3E606F', marginLeft: Scale(47), marginTop: Scale(20), borderRadius: 50, justifyContent: 'center' }}>
                        <Image source={IMG_CONST.editButtonImg} style={styles.editButton} />
                    </TouchableOpacity>

                </ImageBackground>
            </View>
        )
    }

    informationView = () => {
        return (
            <View style={{ width: "90%", alignSelf: "center" }}>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>First Name</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"txtInputFirstName"}
                            style={styles.input}
                            value={this.state.firstName}
                            onChangeText={(text) => this.setState({ firstName: text })}
                            autoCapitalize='none'
                            placeholder='Your first name'
                            placeholderTextColor='#193441'
                        />
                        {this.state.errors.fname !== "" && <Text style={styles.inputErrorTxt}>{this.state.errors.fname}</Text>}
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Last Name</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"txtInputLastName"}
                            style={styles.input}
                            onChangeText={(text) => this.setState({ lastName: text })}
                            value={this.state.lastName}
                            autoCapitalize='none'
                            placeholder='Your last name'
                            placeholderTextColor='#193441'
                        />
                        {this.state.errors.lname !== "" && <Text style={styles.inputErrorTxt}>{this.state.errors.lname}</Text>}
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Email</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"txtInputEmail"}
                            style={styles.input}
                            value={this.state.email}
                            onChangeText={(text) => this.setState({ email: text })}
                            autoCapitalize='none'
                            placeholder='preset email id here'
                            placeholderTextColor='#193441'
                            autoCorrect={false}
                        />
                        {this.state.errors.email !== "" && <Text style={styles.inputErrorTxt}>{this.state.errors.email}</Text>}
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Phone Number</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"txtInputPhone"}
                            style={styles.input}
                            value={this.state.phone}
                            onChangeText={(text) => this.setState({ phone: text })}
                            autoCapitalize='none'
                            placeholder='Enter Your Phone Number'
                            keyboardType='phone-pad'
                            placeholderTextColor='#193441'
                            maxLength={16}
                        />
                        {(this.state.errors.phone !== "")&& <Text style={styles.inputErrorTxt}>{this.state.errors.phone}</Text>}
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>LinkedIn URL</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"LinkedInURL"}
                            style={styles.input}
                            value={this.state.linkedInUrl}
                            onChangeText={(text) => this.setState({ linkedInUrl: text })}
                            autoCapitalize='none'
                            placeholder='Enter your linkedin profile'
                            placeholderTextColor='#193441'
                        />
                    </View>
                </View>
            </View>
        )
    }
    saveButton = () => {
        return (
            <TouchableOpacity style={styles.applyNowView} testID={"btnSave"} onPress={() => this.editProfile()}>
                <Text style={styles.saveTxt}>Save</Text>
            </TouchableOpacity>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaView}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss}>
                        <ScrollView>
                        <KeyboardAvoidingView keyboardVerticalOffset={helpers.getOS()=="ios"? 100.0:36.0} behavior="padding">
                            {this.renderHeader()}
                            {this.informationView()}
                            {this.saveButton()}
                        </KeyboardAvoidingView>
                    </ScrollView>
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView: { flex: 1 },
    backgroundCss: { flex: 1 },
    renderHeaderMain: { justifyContent: 'center' },
    backgroundHeaderCss: {  height: Scale(170),
           width: "100%",
           borderBottomLeftRadius: Scale(24),
           borderBottomRightRadius: Scale(24),
           justifyContent: "center",
           paddingTop: Scale(40),
           paddingBottom: Scale(24),},
    profilePicImage: { alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(100), borderRadius: Scale(50) },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    contactInfo: {
        fontSize: Scale(36),
        fontWeight: "700"
    },
    input: {
        height: 30,
        padding: 5,
        borderBottomWidth: 1, borderColor: "#000"
    },
    formMain: { marginTop: Scale(17) },
    formSecondView: { marginTop: Scale(10) },
    saveTxt: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        alignSelf: 'center'
    },
    applyNowView: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#3E606F', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(54)
    },
    editButton: {
        height: Scale(16), width: Scale(15), zIndex: 999, alignSelf: 'center'
    },
    mainTextName: {
        color: '#193441',
        fontSize: Scale(16),
        fontWeight: '600'
    },
    inputErrorTxt: {
        fontSize: Scale(12),
        color: 'red',
        marginTop: Scale(2)
    }
})
// Customizable Area End