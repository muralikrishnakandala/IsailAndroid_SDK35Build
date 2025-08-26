import { Text, StyleSheet, View, Image, TouchableOpacity, SafeAreaView, ImageBackground, ScrollView, Platform,TextInput, ActivityIndicator ,KeyboardAvoidingView, Dimensions} from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import SignupRecruiterScreenController from './SignupRecruiterScreenController';
import { Dropdown } from 'react-native-element-dropdown';
const {height} = Dimensions.get("window")
export const configJSON = require("../config");
// Customizable Area End
export default class SignupRecruiterScreen extends SignupRecruiterScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.safeareaView}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.safeImag} >
                    <View style={styles.safViews}>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.centerLogoImag} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderItemLocationCountry = (item: any) => {
        return (
            <View style={styles.itemLocation}>
                <Text style={styles.textItemLocation}>{item.name}</Text>
            </View>
        );
    }

    renderName = () => {
        return (
            <View style={styles.firstView}>
                <Text style={{...styles.signText, paddingTop:this.isPlatformiOS()?Scale(20):0}}>Sign up</Text>
                <View style={styles.nameMainView}>
                    <Text style={styles.nameText}>First name</Text>
                    <TextInput testID='firstName'
                        placeholder='Your first name'
                        style={styles.firstNameInput}
                        placeholderTextColor='#5E7078'
                        autoCapitalize='none'
                        value={this.state.firstName}
                        keyboardType='default'
                        onChangeText={(text) => this.setState({ firstName: text })}
                    />
                </View>
                <View style={styles.secondView}>
                    <Text style={styles.nameText}>Last name</Text>
                    <TextInput testID='lastName'
                        placeholder='Your last name'
                        style={styles.firstNameInput}
                        placeholderTextColor='#5E7078'
                        autoCapitalize='none'
                        value={this.state.lastName}
                        keyboardType='default'
                        onChangeText={(text) => this.setState({ lastName: text })}
                    />
                </View>
                <View style={styles.secondView}>
                    <Text style={styles.nameText}>Email</Text>
                    <TextInput testID='email'
                        placeholder='Your email id'
                        style={styles.firstNameInput}
                        placeholderTextColor='#5E7078'
                        autoCapitalize='none'
                        editable={false}
                        value={this.state.email}
                        maxLength={50}
                        keyboardType='email-address'
                        onChangeText={(text) => this.setState({ email: text })}
                    />
                </View>
                <View style={styles.secondView}>
                    <Text style={styles.nameText}>Company name</Text>
                    <TextInput testID='company'
                        placeholder='Your company name'
                        style={styles.firstNameInput}
                        placeholderTextColor='#5E7078'
                        autoCapitalize='none'
                        value={this.state.company}
                        keyboardType='default'
                        onChangeText={(text) => this.setState({ company: text })}
                    />
                </View>
                <View style={styles.secondView}>
                    <Text style={styles.nameText}>Location/Country</Text>
                    <Dropdown
                        testID='locationID'
                        style={styles.dropdownRec}
                        placeholderStyle={styles.placeholderStyleRec}
                        selectedTextStyle={styles.selectedTextStyleRec}
                        inputSearchStyle={styles.inputSearchStyleRec}
                        iconStyle={styles.iconStyleRec}
                        containerStyle={{ padding: Scale(10), width: '90%' }}
                        itemContainerStyle={{ padding: Scale(6) }}
                        search
                        maxHeight={300}
                        labelField="name"
                        valueField="code"
                        searchPlaceholder="Search..."
                        value={this.state.Country}
                        placeholder="Enter Your location/country"
                        data={this.state.countryList}
                        onChange={(item) => {
                            this.setState({ Country: item.name })
                        }}
                        dropdownPosition='top'
                        renderItem={this.renderItemLocationCountry.bind(this)}
                    />
                </View>
                <View style={styles.secondView}>
                    <Text style={styles.nameText}>Phone Number</Text>
                    <TextInput testID='phoneID'
                        placeholder='Enter Your Phone Number'
                        style={styles.firstNameInput}
                        placeholderTextColor='#5E7078'
                        maxLength={16}
                        keyboardType='phone-pad'
                        value={this.state.phone}
                        onChangeText={this.handleRecuiterPhoneNumberChange}
                    />
                </View>
            </View>
        )
    }
    renderContinue = () => {
        return (
            <View style={styles.continueView}>
                <TouchableOpacity testID='btnContinue' style={styles.continueButton} onPress={() => this.apiRecruiterSignUptFunction()} >
                    {this.state.isLoading ? <ActivityIndicator size={"small"} color='#FFFCF7' />
                        : <Text style={styles.continueText}>Sign up</Text>}
                </TouchableOpacity>
                <View style={styles.loginView}>
                    <Text style={styles.alredyText}>{configJSON.alreadyAccount}</Text>
                    <TouchableOpacity onPress={this.openAlertRec} >
                        <Text style={styles.loginText}>Login</Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <View style={styles.container}>
                {this.renderHead()}
                <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={this.isPlatformiOS()? 'padding' : undefined} 
                keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
            >
                <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    {this.renderName()}
                    {this.renderContinue()}
                </ScrollView></KeyboardAvoidingView>
            </View>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    keyboardContainer:{flex:1},
    container: {
        flex: 1
    },
    safeareaView: {
        height: Platform.OS === "ios"?height/6:Scale(92)
    },
    safeImag: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignItems: "center",
        resizeMode: 'contain',
        paddingTop: Scale(40),
        paddingBottom: Scale(20) 
    },
    safViews: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(-20)
    },
    bacArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    centerLogoImag: {
        height: Scale(32),
        width: Scale(70),
        resizeMode: 'contain'
    },
    signupView: {
        marginTop: Scale(50),
    },
    signupMainView: {
        flexDirection: 'row',
        alignItems: 'center',
        width: Scale(250),
        justifyContent: 'space-between',
        paddingLeft: Scale(20)
    },
    backView: {
        height: Scale(30),
        width: Scale(30),
        borderRadius: Scale(15),
        borderWidth: 1,
        backgroundColor: 'black',
        alignItems: 'center',
        justifyContent: 'center'
    },
    backImg: {
        height: Scale(20),
        width: Scale(20),
        tintColor: '#fff'
    },
    signText: {
        fontSize: Scale(36),
        fontWeight: '700',
        lineHeight: Scale(48),
        marginLeft: Scale(18),
        color: '#193441',
    },
    firstView: {
        paddingLeft: Scale(10)
    },
    nameMainView: {
        height: Scale(70),
        width: Scale(370),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        marginTop: Scale(20),
        borderColor: '#193441'
    },
    secondView: {
        height: Scale(70),
        width: Scale(370),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        marginTop: Scale(20),
        borderColor: '#193441'
    },
    nameText: {
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441',
        paddingLeft: Scale(3)
    },
    firstNameInput: {
        paddingTop: Scale(22),
        fontSize: Scale(12),
        fontWeight: '400',
        lineHeight: Scale(16.34),
        color: '#193441'
    },
    continueView: {
        marginBottom: Scale(50)
    },
    continueButton: {
        height: Scale(48),
        width: Scale(380),
        alignSelf: 'center',
        borderRadius: Scale(12),
        backgroundColor: '#3E606F',
        marginTop: Scale(80),
        alignItems: 'center',
        justifyContent: 'center'
    },
    continueText: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#FCFFF5',
        lineHeight: Scale(24.51)
    },
    loginView: {
        flexDirection: 'row',
        alignSelf: 'center',
        paddingTop: Scale(12),
        justifyContent: 'center'
    },
    alredyText: {
        fontSize: Scale(12),
        fontWeight: '400',
        lineHeight: Scale(16.34)
    },
    loginText: {
        fontSize: Scale(12),
        fontWeight: '700',
        paddingLeft: Scale(6),
        lineHeight: Scale(16.34),
        color: '#193441'
    },
    editcvRec: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    editCVRowRec: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: Scale(20),
        marginTop: Scale(20)
    },
    dropdownRec: {
        marginTop: Scale(5),
        height: Scale(40),
        width: '99%',
        alignSelf: 'center'
    },
    itemLocation: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemLocation: {
        flex: 1,
        fontSize: Scale(15.5),
    },
    placeholderStyleRec: {
        fontSize: Scale(14.5),
    },
    selectedTextStyleRec: {
        fontSize: Scale(14),
    },
    iconStyleRec: {
        width: 20,
        height: 20,
    },
    inputSearchStyleRec: {
        height: 40,
        fontSize: Scale(15),
    }
})
// Customizable Area End