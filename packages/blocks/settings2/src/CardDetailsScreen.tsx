//@ts-nocheck
import { Text, StyleSheet, View, Image, TouchableOpacity, ScrollView, SafeAreaView, ImageBackground,ActivityIndicator } from 'react-native'
// Customizable Area Start
import React from 'react'
import CardDetailsScreenController from './CardDetailsScreenController'
import Scale from '../../../components/src/Scale'
import * as IMG_CONST from './assets';
import { CardDetails } from './CardDetails';
// Customizable Area End
export default class CardDetailsScreen extends CardDetailsScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.hearderSafeArea}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.cardDeatilsHeaderImg} >
                    <View style={styles.cardDeatilsHeaderSafeView}>
                        <TouchableOpacity testID='btnGoBack'
                            onPress={this.backButton} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.cardDeatilsHeaderBackArrow} />
                        </TouchableOpacity>
                        <Text style={styles.cardDeatilsHeaderText}>Card Details</Text>
                    </View>
                </ImageBackground>
            </View>
        )
    }
    /* istanbul ignore next */
    renderCards = () => {
        return (
            <View style={styles.rendercardcontainer}>
                <Text style={styles.titleText}>Selected Cards</Text>
                {this.state.cardDetailArray && this.state.cardDetailArray?.map((item: any, index: number) => {
                    const expiryDate = item?.attributes?.card?.exp_month + "/" + item?.attributes?.card?.exp_year
                                        return (
                        <>
                            {item?.attributes?.default &&
                                <CardDetails
                                    testID={"CardDetailsTouchable"}
                                    CardType={'Selected'}
                                    cardHolder={item?.attributes?.billing_details?.name}
                                    expiryDate={expiryDate}
                                    cardNumber={item?.attributes?.card?.last4}
                                    cardImage={IMG_CONST.MASTER_WITHOUT}
                                    cardName={item?.attributes?.card?.display_brand}
                                />
                            }
                        </>
                    )
                })}
                <Text style={[styles.titleText, { marginTop: Scale(20) }]}>Other Cards</Text>
                {this.state.cardDetailArray && this.state.cardDetailArray?.map((item: any, index: number) => {
                    const expiryDate = item?.attributes?.card?.exp_month + "/" + item?.attributes?.card?.exp_year
                    return (
                        <TouchableOpacity activeOpacity={0.7} style={styles.cardsView} onPress={() => this.selectedCardApi(item?.id)}>
                            <CardDetails
                                testID={"CardDetailsTouchable"}
                                CardType={'unSelected'}
                                cardHolder={item?.attributes?.billing_details?.name}
                                expiryDate={expiryDate}
                                cardNumber={item?.attributes?.card?.last4}
                                cardImage={IMG_CONST.MASTER_WITHOUT}
                                cardName={item?.attributes?.card?.display_brand}
                            />
                        </TouchableOpacity>
                    )
                })}
            </View>
        )
    }

    renderContinue = () => {
        return (
            <View>
                <TouchableOpacity testID='btnContinue' style={styles.addNewCardBtn} onPress={this.navigation} >
                    <Text style={styles.addNewCardText}>Add New Card</Text>
                </TouchableOpacity>
            </View>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.backgroundImg} style={styles.container}>
                {this.renderHead()}
                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} >
                    {this.state.isLoading ? <ActivityIndicator style={styles.activitystyle} size="small" color='#193441' /> :
                        <>
                            {this.renderCards()}
                            {this.renderContinue()}
                        </>
                    }
                    <View style={styles.Bottom}/>
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    Bottom: {marginBottom:Scale(20)},
    rendercardcontainer: {paddingTop:Scale(30)},
    scrollView: {marginTop:Scale(-30)},
    activitystyle:{marginTop:Scale(320),width:"100%"},
    container: {
        flex: 1
    },
    hearderSafeArea: {
    },
    cardDeatilsHeaderText: {
        fontSize: Scale(24),
        fontWeight: "700",
        color: "#FCFFF5",
        marginLeft: Scale(105)
    },
    cardDeatilsHeaderImg: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop:Scale(30),
        paddingBottom:Scale(20)
    },
    cardDeatilsHeaderSafeView: {
        flexDirection: 'row',
        width:"100%",
        marginLeft: Scale(15),
        alignItems: 'center',
        marginTop: Scale(-20)
    },
    cardDeatilsHeaderBackArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: "#FCFFF5",
        resizeMode: 'contain'
    },
    cardsView: {
        marginTop: Scale(3)
    },
    titleText: {
        fontSize: Scale(32),
        fontWeight: '700',
        marginLeft: Scale(20),
        lineHeight: Scale(42.66),
        color: '#193441'
    },
    nameText: {
        marginTop: Scale(40),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    addNewCardBtn: {
        borderWidth: 0.2,
        height: Scale(55),
        width: Scale(370),
        borderRadius: Scale(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#3E606F',
        alignSelf: 'center',
        marginTop: Scale(50), marginBottom: Scale(15)
    },
    addNewCardText: {
        fontSize: Scale(18),
        color: '#FCFFF5',
        fontWeight: '400'
    }
})
// Customizable Area End