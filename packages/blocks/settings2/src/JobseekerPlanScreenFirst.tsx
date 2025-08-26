//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, ImageBackground, Image } from 'react-native'
// Customizable Area Start
import React from 'react'
import * as IMG_CONST from "./assets"
import Icon from 'react-native-vector-icons/FontAwesome';
import moment from 'moment'
import JobseekerPlanScreenFirstController from './JobseekerPlanScreenFirstController'
import Scale from '../../../components/src/Scale'
// Customizable Area End
export default class JobseekerPlanScreenFirst extends JobseekerPlanScreenFirstController {
    // Customizable Area Start
    renderHeadRecPlan = () => {
        return (
            <View style={styles.headerViewPlanFirstContainer}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerImagePlanFirstContainer} >
                    <View style={styles.safeViewPlanFirstContainer}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} style = {{width:"20%"}}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.back_arrowContent} />
                        </TouchableOpacity>
                        <View style= {{width:"60%", alignItems: "center", alignContent: "center"}}>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.headerlogoContent} />
                        </View>
                        <View style = {{width:"20%"}}>
                            <Text></Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    /*istanbul ignore next*/
    renderServicesFunction = () => {
        if (!this.state.subscriptions?.attributes?.description) {
            return (<></>);
        }
        else {
            const descriptionArr:Array<any> = [];
            const plan = this.state.subscriptions.attributes
            if (plan?.description && JSON.stringify(plan?.description) !== "{}") {
                for (const itemDes in plan.description) {
                    descriptionArr.push({ key: itemDes, value: plan.description[itemDes] })
                }
            }
            return descriptionArr.map((item: any) => (
                <View style={[styles.serviceViewPlanFirstView]} key={item.key}>
                    <Icon
                        testID='btnofIcon'
                        style={styles.serviceTickPlanFirstContent}
                        name={'check-circle'}
                        color={'#FCFFF5'}
                        size={18}
                        
                    />
                    <Text style={styles.serviceTxtPlanFirstContent}>{item.value}</Text>
                </View>
            ))
        }
    }

    /*istanbul ignore next*/
    renderPlanContainer = () => {
        const { subscriptions } = this.state
        return (
            <>
                <View style={styles.slideContainerPlanFirstContainer}>
                    <View style={{ width: '90%', marginTop: Scale(5), alignSelf: 'center', padding: Scale(5) }}>
                        <View>
                            <Text style={styles.slideTitlePlanFirstContent}>{subscriptions?.attributes?.name}</Text>
                            <View style={styles.priceViewPlanFirstContent}><Text style={{ fontSize: Scale(32), fontWeight: "700", color: "#fff" }}>{subscriptions?.attributes?.price}$</Text><Text style={styles.priceTxt}>/mo</Text></View>
                        </View>
                    </View>
                    <View style={styles.marginTopView}>
                        <View style={{ width: "90%", marginBottom: Scale(24), marginHorizontal: Scale(5) }}>
                            <Text style={{ color: "#fff", fontWeight: "600", fontSize: Scale(14) }}>Next Billing Date: {moment(this.state.subscriptions?.attributes?.next_billing_date ?? new Date(), "YYYY-MM-DD").format("MMMM DD,YYYY")}</Text>
                        </View>
                        <View style={{ width: "90%", marginHorizontal: Scale(5) }}>
                            {this.renderServicesFunction()}
                        </View>
                    </View>
                </View>
            </>
        )
    }

    /* istanbul ignore next */
    renderContinueRecruiterPlan = () => {
        return (
            <>
            {this.state.expiredJobseeker ?
                    <TouchableOpacity style={styles.continueButtonView} testID='btnContinue' onPress={() => {
                        this.props.navigation.navigate("SignupYourPlanScreen",{
                            screenName:"subscriptionPlan",
                            screenNameForExpiryJobseeker:'JobseekerPlanScreenFirst',
                            jobseekerOfChangePlan: "jobseekerOfChangePlan",
                        })
                    }}>
                        <Text style={styles.continueTextPlanFirstContent}>Change Plan</Text>
                    </TouchableOpacity>
                    :
                    <TouchableOpacity style={styles.continueButtonView} testID='btnContinue' onPress={() => {
                        this.props.navigation.navigate("SettingsScreen", {
                            planName: "hello",
                            screenNameForExpiry:'JobseekerPlanScreenFirst'
                        })
                    }} >
                        <Text style={styles.continueTextPlanFirstContent}>Go to settings</Text>
                    </TouchableOpacity>
                    }
            
            </>
        )
    }
    // Customizable Area End

    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.containerPlanFirst1}>
                {this.renderHeadRecPlan()}
                <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    {this.renderPlanContainer()}
                    {this.renderContinueRecruiterPlan()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    containerPlanFirst1: {
        flex: 1
    },


    headerlogoContent: {
        height: Scale(32),
        width: Scale(70)
    },
    back_arrowContent: {
        height: Scale(22),
        width: Scale(22)
    },
    headerImagePlanFirstContainer: {
          height: Scale(170), width: '100%',
                      flexDirection: 'row',
                      justifyContent: 'space-around',
                      alignItems: 'center',
                      paddingTop: Scale(20),
    },
    headerViewPlanFirstContainer: {
        height: Scale(122)
    },
    safeViewPlanFirstContainer: {
        flexDirection: "row",
               alignItems: "center",
               justifyContent: "space-between",
               marginTop: Scale(-30),
               marginHorizontal: Scale(20),
               paddingHorizontal: Scale(14),
               borderBottomLeftRadius: Scale(24),
               borderBottomRightRadius: Scale(24),

    },
    monthtext: {
        alignSelf: 'flex-end',
        fontSize: Scale(25),
        fontWeight: '600',
        padding: Scale(15)
    },

    continueButtonView: {
        borderWidth: 0.1,
        height: Scale(55),
        width: Scale(370),
        borderRadius: Scale(15),
        backgroundColor: '#36606A',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(100)

    },
    
    continueTextPlanFirstContent: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#FCFFF5',
    },

    slideTitlePlanFirstContent: { fontSize: Scale(20), fontWeight: '700', color: '#FCFFF5' },
    selecttext8: {
        fontSize: Scale(32),
        fontWeight: '700',
        marginLeft: Scale(15),
        lineHeight: Scale(48)
    },

    slideContainerPlanFirstContainer: {
        backgroundColor: '#36606A',
        height: Scale(380),
        width: "90%",
        alignSelf: 'center',
        borderRadius: Scale(26),
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 12 },
        marginTop: Scale(50),
        shadowOpacity: 0.15,
        elevation: 3,
    },
    priceViewPlanFirstContent: { flexDirection: 'row', alignItems: 'center', color: '#FCFFF5', marginTop: Scale(2) },

    marginTopView: { marginTop: Scale(12), marginHorizontal: Scale(5), width: "90%", alignItems: "center" },
    
    serviceViewPlanFirstView: { paddingVertical: Scale(5), flexDirection: 'row', alignItems: 'center', width: "100%" },

    priceTxt: { fontSize: Scale(24), fontWeight: '800', color: '#FCFFF5' },
    inactiveSlideColor: { color: '#36606A' },
    monthTxt: { fontSize: Scale(18), color: '#FCFFF5' },
    inactiveRightTick: { backgroundColor: '#36606A' },

    serviceTickPlanFirstContent: { marginRight: Scale(8), alignItems: 'center' },
    serviceTxtPlanFirstContent: { color: '#FFFFFF', fontSize: Scale(16) },
})
// Customizable Area End