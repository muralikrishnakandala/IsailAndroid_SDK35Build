import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, ActivityIndicator, Image, ScrollView, TextInput,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import SignupEditCvScreenController from './SignupEditCvScreenController7'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import { RadioButton } from 'react-native-paper';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController {
    // Customizable Area Start
    renderHeadEditCv7 = () => {
        return (
            <View>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerImgSyle} >
                    <View style={styles.editCvHeaderView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.editCvBackArrow} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.editCVHeaderCenterLogo} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderEditCvForm7 = () => {
        /* istanbul ignore next */
        return (
            <View>
                <Text style={styles.editcvText7}>Edit CV</Text>
                <Text style={styles.editcvTitle}>Personal Information</Text>
                <Text style={styles.labelTxtStyle}>Height(cm)</Text>
                <TextInput
                    testID='height'
                    value={this.state.height}
                    placeholder='170cm'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ height: text })
                        this.saveInfoStorage('height', text)
                    }}
                    style={styles.txtInput}
                />
                <Text style={styles.labelTxtStyle}>Weight(kg)</Text>
                <TextInput
                    testID='weight'
                    value={this.state.weight}
                    placeholder='72kg'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ weight: text })
                        this.saveInfoStorage('weight', text)
                    }}
                    style={styles.txtInput}
                />
                <Text style={styles.labelTxtStyle}>Blood Group</Text>
                <TextInput
                    testID='bloodGroup'
                    value={this.state.bloodGroup}
                    placeholder='O+'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ bloodGroup: text })
                        this.saveInfoStorage('blood_group', text)
                    }}
                    style={styles.txtInput}
                />
                <Text style={styles.labelTxtStyle}>Sex</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', width: "80%", flexWrap: 'wrap',marginLeft:Scale(20)}}>
                    <View style={{ flexDirection: 'row', }}>
                        <RadioButton
                            testID='gender' 
                            value="0"
                            status={this.state.sex === 0 ? 'checked' : 'unchecked'}
                            onPress={() => this.setState({ sex: 0 })}
                        />
                        <Text style={{ alignSelf: 'center', fontSize: Scale(14), fontWeight: '700' }}>Male</Text>
                    </View>
                    <View style={{ flexDirection: 'row', }}>
                        <RadioButton
                            value="1"
                            status={this.state.sex === 1 ? 'checked' : 'unchecked'}
                            onPress={() => this.setState({ sex: 1 })}
                        />
                        <Text style={{ alignSelf: 'center', fontSize: Scale(14), fontWeight: '700' }}>Female</Text>
                    </View>
                </View>

                <Text style={styles.labelTxtStyle}>Boiler Suit Size</Text>
                <TextInput
                    testID='suitSize'
                    value={this.state.boilerSuitSize}
                    placeholder='Size'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ boilerSuitSize: text })
                        this.saveInfoStorage('boiler_suit_size', text)
                    }}
                    style={styles.txtInput}
                />
                <Text style={styles.labelTxtStyle}>Color of eyes</Text>
                <TextInput
                    testID='eyeColor'
                    value={this.state.colorOfEyes}
                    placeholder='Blue'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ colorOfEyes: text })
                        this.saveInfoStorage('eyes_color', text)
                    }}
                    style={styles.txtInput}
                />
                <Text style={styles.labelTxtStyle}>Color of Hair</Text>
                <TextInput
                    testID='hairColor'
                    value={this.state.colorOfHair}
                    placeholder='Brown'
                    placeholderTextColor='#7B898D'
                    onChangeText={(text) => {
                        this.setState({ colorOfHair: text })
                        this.saveInfoStorage('hair_color', text)
                    }}
                    style={styles.txtInput}
                />
            </View>
        )
    }

    renderContinue = () => {
        return (
            <View style={styles.saveAndNxtView}>
                <TouchableOpacity testID='btnContinue' style={styles.saveAndNxtBtn} onPress={() => this.onNextPress()} >
                    {this.state.editLoading ? <ActivityIndicator size={"small"} color='#FFFCF7' style={styles.applyNowIcons} />
                        : <Text style={styles.saveAndNxtTXt}>Save & Next</Text>}
                </TouchableOpacity>
            </View>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHeadEditCv7()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
                   >
                <ScrollView showsVerticalScrollIndicator={false} >
                    {this.renderEditCvForm7()}
                    {this.renderContinue()}
                </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerImgSyle: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop: Scale(30),
        paddingBottom: Scale(20)
    },
    editCvHeaderView: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    editCvBackArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    editCVHeaderCenterLogo: {
        height: Scale(32),
        width: Scale(70)
    },
    labelTxtStyle: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    saveAndNxtView: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: Scale(40)
    },
    saveAndNxtBtn: {
        width: '90%',
        height: Scale(55),
        backgroundColor: '#3E606F',
        borderRadius: Scale(12),
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(45),
    },
    saveAndNxtTXt: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    txtInput: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6) },
    editcvTitle: { fontSize: Scale(18), fontWeight: '700', color: '#193441', marginHorizontal: Scale(20) },
    editcvText7: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    applyNowIcons: {
        color: '#FCFFF5',
        marginLeft: Scale(168.5)
    },
})
// Customizable Area Start