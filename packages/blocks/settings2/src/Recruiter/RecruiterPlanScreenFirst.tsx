//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, ImageBackground, Image } from 'react-native'
// Customizable Area Start
import React from 'react'
import RecruiterPlanScreenFirstController from './RecruiterPlanScreenFirstController'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from "../assets"
import Icon from 'react-native-vector-icons/FontAwesome';
import moment from 'moment'
// Customizable Area End
export default class RecruiterPlanScreenFirst extends RecruiterPlanScreenFirstController {
    // Customizable Area Start
    renderHeadRecPlan = () => {
        return (
            <SafeAreaView style={styles.headerViewPlanFirst}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerImagePlanFirst} >
                    <View style={styles.safeViewPlanFirst}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.back_arrow8} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.headerlogo8} />
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }

    /*istanbul ignore next*/
    renderServices8 = () => {
        if (!this.state.subscriptions?.attributes?.description) {
            return (<></>);
        }
        else {
            const descriptionArr: Array<any> = [];
            const plan = this.state.subscriptions.attributes
            if (plan?.description && JSON.stringify(plan?.description) !== "{}") {
                for (const itemDes in plan.description) {
                    descriptionArr.push({ key: itemDes, value: plan.description[itemDes] })
                }
            }
            return descriptionArr.map((item: any) => (
                <View style={[styles.serviceViewPlanFirst]} key={item.key}>
                    <Icon
                        testID='btnofIcon'
                        style={styles.serviceTickPlanFirst}
                        name={'check-circle'}
                        size={18}
                        color={'#FCFFF5'}
                    />
                    <Text style={styles.serviceTxtPlanFirst}>{item.value}</Text>
                </View>
            ))
        }
    }

    /*istanbul ignore next*/
    renderPlan = () => {
        const { subscriptions } = this.state
        return (
            <>
                <View style={styles.slideContainerPlanFirst}>
                    <View style={{ width: '90%', alignSelf: 'center', padding: Scale(5), marginTop: Scale(5) }}>
                        <View>
                            <Text style={styles.slideTitlePlanFirst}>{subscriptions?.attributes?.name}</Text>
                            <View style={styles.priceViewPlanFirst}><Text style={{ fontSize: Scale(32), fontWeight: "700", color: "#fff" }}>{subscriptions?.attributes?.price}$</Text><Text style={styles.priceTxt}>/mo</Text></View>
                        </View>
                    </View>
                    <View style={styles.marginTop123}>
                        <View style={{ width: "90%", marginHorizontal: Scale(5), marginBottom: Scale(24) }}>
                            <Text style={{ color: "#fff", fontSize: Scale(14), fontWeight: "600" }}>Next Billing Date: {moment(this.state.subscriptions?.attributes?.next_billing_date ?? new Date(), "YYYY-MM-DD").format("MMMM DD,YYYY")}</Text>
                        </View>
                        <View style={{ width: "90%", marginHorizontal: Scale(5) }}>
                            {this.renderServices8()}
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
                {this.state.expired ?
                    <TouchableOpacity style={styles.continueButton8} testID='btnContinue' onPress={() => this.navigateToChangePlan()} >
                        <Text style={styles.continueTextPlanFirst}>Change Plan</Text>
                    </TouchableOpacity>
                    :
                    <TouchableOpacity style={styles.continueButton8} testID='btnContinue' onPress={() => this.navigateToPlanScreen()} >
                        <Text style={styles.continueTextPlanFirst}>Go to settings</Text>
                    </TouchableOpacity>

                }
            </>
        )
    }
    // Customizable Area End

    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.containerPlanFirst}>
                {this.renderHeadRecPlan()}
                  <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    {this.renderPlan()}
                    {this.renderContinueRecruiterPlan()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    containerPlanFirst: {
        flex: 1
    },

    headerImagePlanFirst: {
        height: Scale(122),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center'
    },
    headerViewPlanFirst: {
        height: Scale(122)
    },
    safeViewPlanFirst: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)

    },

    headerlogo8: {
        height: Scale(32),
        width: Scale(70)
    },
    back_arrow8: {
        height: Scale(22),
        width: Scale(22)
    },
    monthtext: {
        alignSelf: 'flex-end',
        fontSize: Scale(25),
        fontWeight: '600',
        padding: Scale(15)
    },

    continueButton8: {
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
    selecttext8: {
        fontSize: Scale(32),
        fontWeight: '700',
        marginLeft: Scale(15),
        lineHeight: Scale(48)
    },

    slideContainerPlanFirst: {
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
    continueTextPlanFirst: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#FCFFF5',
    },

    slideTitlePlanFirst: { fontSize: Scale(20), fontWeight: '700', color: '#FCFFF5' },
    priceViewPlanFirst: { flexDirection: 'row', alignItems: 'center', color: '#FCFFF5', marginTop: Scale(2) },

    marginTop123: { marginTop: Scale(12), marginHorizontal: Scale(5), width: "90%", alignItems: "center" },
    priceTxt: { fontSize: Scale(24), fontWeight: '800', color: '#FCFFF5' },
    inactiveSlideColor: { color: '#36606A' },
    monthTxt: { fontSize: Scale(18), color: '#FCFFF5' },
    inactiveRightTick: { backgroundColor: '#36606A' },
    serviceViewPlanFirst: { paddingVertical: Scale(5), flexDirection: 'row', alignItems: 'center', width: "100%" },

    serviceTickPlanFirst: { marginRight: Scale(8), alignItems: 'center' },
    serviceTxtPlanFirst: { color: '#FFFFFF', fontSize: Scale(16) },
})
// Customizable Area End