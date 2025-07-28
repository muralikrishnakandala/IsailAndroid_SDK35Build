//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground, Image, FlatList, ScrollView } from 'react-native'
// Customizable Area Start
import React from 'react'
import SignupEditCvScreenController from './SignupEditCvScreenController'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
// Customizable Area End
export default class SignupEditCvScreen extends SignupEditCvScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <SafeAreaView style={styles.safeAreaView}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.safeImage} >
                    <View style={styles.safeView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.backArro} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.centerLogoImage} />
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }

    renderChief = () => {
        return (
            <View>
                <Text style={styles.editcvText}>Edit CV</Text>
                <Text style={styles.bioText}>Bio</Text>
                <View style={styles.bioView}>
                    <View>
                        <Text style={styles.loremBioText}>Lorem ipsum dolor sit amet consectetur. In lectus dictumst dictumst facilisis curabitur. Viverra tellus pellentesque malesuada aenean vestibulum amet. Aliquam augue hendrerit mauris sed amet nec sit non senectus. Sit enim pulvinar convallis cras at.</Text>
                    </View>
                </View>
                <View style={styles.lineView} />
                <Text style={styles.yourText}>Your skills</Text>
            </View>
        )
    }

    /* istanbul ignore next */
    renderYourSkill = () => {
        return (
            <View>
                <FlatList data={this.state.yourSkill}
                    renderItem={(item) => this.yourskillList(item)}
                    numColumns={3}
                />
            </View>
        )
    }

    /* istanbul ignore next */
    yourskillList = (item: any) => {
        return (
            <View>
                <View style={styles.skillView}>
                    <View style={styles.combatView}>
                        <Text style={styles.combatText}>{item.item.name}</Text>
                    </View>
                    <View>
                    </View>
                   
                </View>
            </View>
        )
    }

    /* istanbul ignore next */
    renderExperience = () => {
        return (
            <View>
                <FlatList
                    data={this.state.workExperience}
                    renderItem={(item) => this.ExperienceList(item)}
                />
            </View>
        )
    }

    /* istanbul ignore next */
    ExperienceList = (item: any) => {
        return (
            <View style={styles.experinceListView}>
                <View style={styles.experincView}>
                    <View style={styles.dateView}>
                        <Text style={styles.designationText}>{item.item.designation}</Text>
                        <Text style={styles.dateText}>{item.item.date}</Text>
                    </View>
                    <Text style={styles.nameText}>{item.item.name}</Text>
                    <Text style={styles.descriptionText}>{item.item.discription}</Text>
                </View>
            </View>
        )
    }

    renderWorkExperience = () => {
        return (
            <View style={styles.experinceView}>
                <Text style={styles.workText} >Work Experience</Text>
            </View>
        )
    }
    renderAddExperience = () => {
        return (
            <View style={styles.addMainView}>
                <TouchableOpacity style={styles.addView}>
                    <Image source={IMG_CONST.ADD_IMG} style={styles.pluseLogoImg} />
                </TouchableOpacity>
                <Text style={styles.addtext}>Add more experience</Text>
            </View>
        )
    }

    renderContinue = () => {
        return (
            <View style={styles.continueView}>
                <TouchableOpacity testID='btnContinue' style={styles.continueButton} onPress={() => this.props.navigation.navigate("SignupYourPlanScreen")} >
                    <Text style={styles.continueText}>Save & Continue</Text>
                </TouchableOpacity>
            </View>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHead()}
                <ScrollView showsVerticalScrollIndicator={false} >
                    {this.renderChief()}
                    {this.renderYourSkill()}
                    {this.renderWorkExperience()}
                    {this.renderExperience()}
                    {this.renderAddExperience()}
                    {this.renderContinue()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({

    container: {
        flex: 1
    },
    safeAreaView: {

    },
    safeImage: {
        height: Scale(122),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center'
    },
    safeView: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    backArro: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    centerLogoImage: {
        height: Scale(32),
        width: Scale(70)
    },
    bioView: {
        marginTop: Scale(8),
        // padding:Scale(12)
        paddingRight: Scale(23),
        paddingBottom: Scale(15)
    },
    editcvText: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginLeft: Scale(20),
        color: '#193441'
    },
    bioText: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    chiefView: {
        height: Scale(160),
        width: Scale(365),
        alignSelf: 'center',
        marginTop: Scale(30),
        backgroundColor: '#D9D9D9'
    },
    chiefView2: {
        height: Scale(160),
        width: Scale(365),
        alignSelf: 'center',
        marginTop: Scale(15),
        backgroundColor: '#D9D9D9'
    },
    chiefmainView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        padding: Scale(10),
    },
    chiefText: {
        fontSize: Scale(20),
        fontWeight: '700',
    },
    febText: {
        fontSize: Scale(16),
        paddingLeft: Scale(30)
    },
    shipText: {
        fontSize: Scale(18),
        fontWeight: '400',
        marginLeft: Scale(30)
    },
    loremText: {
        marginLeft: Scale(30),
        lineHeight: Scale(22),
        marginTop: Scale(12),
        fontSize: Scale(16)
    },
    loremBioText: {
        marginLeft: Scale(20),
        lineHeight: Scale(16.34),
        marginTop: Scale(8),
        fontSize: Scale(12),
        fontWeight: '400',
        color: '#193441'

    },
    lineView: {
        borderWidth: 1,
        width: Scale(370),
        alignSelf: 'center',
        borderColor: '#193441'
    },
    yourText: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginTop: Scale(22),
        marginLeft: Scale(20),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    skillView: {

    },
    combatView: {
        backgroundColor: '#91AA9D80',
        marginLeft: Scale(20),
        borderRadius: Scale(15),
        marginTop: Scale(15)

    },
    combatText: {
        fontSize: Scale(10),
        fontWeight: '400',
        padding: Scale(8),
        lineHeight: Scale(13.62),
        color: '#193441'
    },
    addText:{
        fontSize: Scale(10),
        fontWeight: '400',
        padding: Scale(8),
        lineHeight: Scale(13.62),
        color: '#193441'
    },
    addMainView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(18),
    },
    experinceListView: {
        marginTop: Scale(22)
    },
    experincView: {
        height: Scale(148),
        width: Scale(370),
        alignSelf: 'center',
        borderLeftWidth: 4,
        borderColor: "#91AA9D",
        backgroundColor: '#91AA9D80'
    },
    dateView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: Scale(12)
    },
    designationText: {
        fontSize: Scale(20),
        fontWeight: '700',
        lineHeight: Scale(27.24),
        color: '#193441'
    },
    dateText: {
        fontSize: Scale(12),
        fontWeight: '600',
        lineHeight: Scale(17.34),
        color: '#193441'
    },
    nameText: {
        marginLeft: Scale(12),
        fontSize: Scale(12),
        fontWeight: '600',
        lineHeight: Scale(16.34),
        color: '#193441'
    },
    descriptionText: {
        fontSize: Scale(12),
        fontWeight: '300',
        lineHeight: Scale(16.34),
        padding: Scale(12),
        color: '#193441'
    },
    experinceView: {
        marginTop: Scale(22),

    },
    workText: {
        marginLeft: Scale(20),
        fontSize: Scale(14),
        fontWeight: '700',
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    addView: {
        height: Scale(20),
        width: Scale(20),
        borderRadius: Scale(12),
        borderWidth: 1,
        marginLeft: Scale(30),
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
        width: Scale(365),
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
    }

})
// Customizable Area Start