// Customizable Area Start
import React from 'react'
import { Text, StyleSheet, View, Image, TouchableOpacity, TextInput, SafeAreaView, ImageBackground, ActivityIndicator} from 'react-native'
import MakePaymentScreenController, { configJSON } from './MakePaymentScreenController'
import Scale from '../../../components/src/Scale'
import * as IMG_CONST from './assets';
// Customizable Area Endr
export default class MakePaymentScreen extends MakePaymentScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.safeAreaView}>
                <ImageBackground source={IMG_CONST.SAFE_IMG} style={styles.safeImg} >
                    <View style={styles.safView}>
                        <TouchableOpacity testID='btnGoBack'
                            onPress={this.backButtonImage} >
                            <Image source={IMG_CONST.BUTTONBACK_IMG} style={styles.backArrow} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.CENTERLOGO_IMG} style={styles.centerLogoImg} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    /* istanbul ignore next */
    renderCoupenCode = () => {
        return (
            <View>
                <Text style={styles.nameText}>Promo code</Text>
                <View style={styles.promoView}>
                    <View style={styles.promoTextView}>
                        <TextInput style={styles.cardNameInput}
                            editable={!this.state.isPromoApplied}
                            testID='PromoCodeId'
                            placeholder='Enter the promo code'
                            placeholderTextColor='#193441'
                            autoCapitalize='none'
                            value={this.state.promoCode}
                            onChangeText={(text) => this.updateCoupenText(text)}
                        />
                    </View>

                    <TouchableOpacity testID='promoBtnContinue' style={[styles.promoContinueButton,
                    this.state.isPromoDisabled ? { backgroundColor: "grey" } : {}, this.state.isPromoApplied ? { backgroundColor: "green" } : {}]}
                        onPress={this.state.isPromoApplied || this.state.isPromoDisabled ? () => { } : this.applyPromoCode} disabled={this.state.isPromoApplied || this.state.isPromoDisabled}
                    >
                        {this.state.showCoupenLoader ? <ActivityIndicator size={"small"} color='#FFFCF7' /> : <Text style={styles.continueText}>{this.state.isPromoApplied ? 'Applied' : 'Apply'}</Text>}
                    </TouchableOpacity>


                </View>
                {this.state.couponError && <Text style={styles.carNnumberText} >*{this.state.errorMessage}</Text>}
            </View>)
    }

    subTotalAmount = () => {
        return (
            <View style={{ marginTop: Scale(30) }}>
                <Text style={styles.makeTextStyle}>{configJSON.orderSummary}</Text>
                <View style={styles.cartOuterBox}>
                    <View style={styles.cartItemDetailsBox}>
                        <Text style={styles.cartHeadingText}>{configJSON.planText}</Text>
                        <Text style={styles.cartText}>{this.props.route?.params?.planName}</Text>
                    </View>
                    <View style={styles.cartItemDetailsBox}>
                        <Text style={styles.cartHeadingText}>{configJSON.priceText}</Text>
                        <Text style={styles.cartText}>${this.props.route?.params?.subscriptionPrice}</Text>
                    </View>
                    {this.renderPromoCodePrice() !== 0 && <View style={styles.cartItemDetailsBox}>
                        <Text style={styles.cartHeadingText}>{configJSON.PromoCode}</Text>
                        <Text testID='promoamount' style={styles.cartText}>${this.renderPromoCodePrice()}</Text>
                    </View>}
                    <View style={styles.cartItemDetailsBox}>
                        <Text style={styles.cartHeadingText}>{configJSON.subTotalText}</Text>
                        <Text style={styles.cartText}>${this.renderPrice() > 0 ? this.renderPrice() : 0}</Text>
                    </View>
                </View>

                <TouchableOpacity testID='btnContinue' style={styles.continueButton} onPress={() => { this.createOrder() }}>
                    <Text style={styles.continueText}>Create Order</Text>
                </TouchableOpacity>
            </View>
        );
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.BACKGROUND_IMG} style={styles.container}>
                <>
                    {this.renderHead()}
                    {this.renderCoupenCode()}
                    {this.subTotalAmount()}
                </>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    keyboardContainer: { flex: 1 },
    container: {
        flex: 1
    },
    safeAreaView: {
        // height: Scale(122)
        marginBottom:Scale(-30)
    },
    safeImg: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop: Scale(30),
        paddingBottom: Scale(20)
    },
    safView: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    backArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: "#FCFFF5",
        resizeMode: 'contain'
    },
    centerLogoImg: {
        height: Scale(32),
        width: Scale(70),
        resizeMode: 'contain'
    },
    paymentView: {
        // marginTop: Scale(24)
    },
    makeText: {
        fontSize: Scale(32),
        fontWeight: '700',
        marginLeft: Scale(20),
        lineHeight: Scale(42.66),
        color: '#193441'
    },
    cardView: {
        borderWidth: 0.1,
        height: Scale(165),
        width: Scale(370),
        alignSelf: 'center',
        marginTop: Scale(30),
        borderRadius: Scale(20),
        backgroundColor: "#3E606F"
    },
    cardtextView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    tanyaView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Scale(10)
    },
    promoView: {
        flexDirection: "row",
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        alignItems: 'center',
        justifyContent: "space-between"

    },
    cardText: {
        fontSize: Scale(8),
        marginTop: Scale(20),
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        fontWeight: '600',
        color: '#FCFFF5',
        lineHeight: Scale(11)
    },
    tanyaText: {
        fontSize: Scale(14),
        fontWeight: '700',
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        color: '#FCFFF5',
        lineHeight: Scale(19.07)
    },
    dateYearText: {
        fontSize: Scale(16),
        fontWeight: '500',
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        color: '#FCFFF5',
        lineHeight: Scale(19.07)
    },
    numbertext: {
        marginTop: Scale(30),
        marginLeft: Scale(20),
        color: '#FCFFF5',
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11)
    },
    numberView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        //marginTop: Scale(5),
    },
    cardnumberText: {
        fontSize: Scale(16),
        fontWeight: '500',
        marginLeft: Scale(20),
        color: '#FCFFF5',
        lineHeight: Scale(22)
    },
    cardImg: {
        height: Scale(30),
        width: Scale(40),
        marginRight: Scale(20),
        resizeMode: 'contain'
    },
    nameText: {
        marginTop: Scale(40),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    removeTextViewStyle: {
        flexDirection: "row",
        alignItems: "center",
    },
    cardNumberText: {
        marginTop: Scale(15),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    dateText: {
        marginTop: Scale(15),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    cvvText: {
        marginTop: Scale(15),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    promoTextView: {
        height: Scale(50),
        width: Scale(180),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        justifyContent: 'center',
        borderColor: '#193441'
    },
    iconStyle: {

        margin: 0,
        padding: 0
    },
    cardNameView: {
        height: Scale(50),
        width: Scale(370),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        justifyContent: 'center',
        borderColor: '#193441'
    },
    cvvNameView: {
        height: Scale(50),
        width: Scale(370),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        justifyContent: 'center',
        borderColor: '#193441'
    },
    cardsNameView: {
        height: Scale(50),
        width: Scale(370),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        justifyContent: 'center',
        borderColor: '#193441'
    },
    dateView: {
        flexDirection: 'row',
        height: Scale(50),
        width: Scale(370),
        borderBottomWidth: 0.3,
        alignItems: 'center',
        alignSelf: 'center',
        borderColor: '#193441',
        marginTop: Scale(5)
    },
    dateImg: {
        height: Scale(20),
        width: Scale(20),
        paddingLeft: Scale(20),
        resizeMode: 'contain'
    },
    mmyyyText: {
        paddingLeft: Scale(10),
        fontSize: Scale(12),
        color: '#193441',
        fontWeight: '400',
        lineHeight: Scale(16.34),

    },
    cardNameInput: {
        fontSize: Scale(12),
        fontWeight: '400',
        lineHeight: Scale(16.34),
        marginTop: Scale(10)
    },
    removeCode: {
        flexDirection: "row",
        marginLeft: Scale(20),
        alignItems: "center",

    },
    removeTextStyle: {
        marginLeft: Scale(10),
        color: "red"
    },
    carNnumberText: {
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11),
        color: '#FF6A6A',
        marginLeft: Scale(20),
        marginTop: Scale(4)
    },

    promoSavingText: {
        fontSize: Scale(12),
        fontWeight: '600',
        lineHeight: Scale(11),
        color: '#FF6A6A',
        marginLeft: Scale(20),
        marginTop: Scale(8)
    },
    promoContinueButton: {
        borderWidth: 0.2,
        height: Scale(45),
        width: Scale(150),
        borderRadius: Scale(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#3E606F',
        alignSelf: 'center',

    },
    continueButton: {
        borderWidth: 0.2,
        height: Scale(55),
        width: Scale(370),
        borderRadius: Scale(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#3E606F',
        alignSelf: 'center',
        marginTop: Scale(50),
        marginBottom: Scale(30)
    },
    continueText: {
        fontSize: Scale(18),
        color: '#FCFFF5',
        fontWeight: '400'
    },
    cartOuterBox: {
        width: "100%",
        padding: Scale(20)
    },
    cartItemDetailsBox: {
        borderBottomWidth: 1,
        borderBottomColor: '#D1DBBD',
        backgroundColor: 'transparent',
        height: Scale(65),
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    cartHeadingText: {
        fontSize: Scale(14),
        fontWeight: '500',
        color: '#193441'
    },
    cartText: {
        fontSize: Scale(14),
        fontWeight: '500',
        color: '#193441'
    },
    makeTextStyle: {
        fontSize: Scale(32),
        fontWeight: '700',
        marginLeft: Scale(20),
        lineHeight: Scale(42.66),
        color: '#193441'
    },
})
// Customizable Area End