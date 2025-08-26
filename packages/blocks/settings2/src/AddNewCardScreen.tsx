import { Text, StyleSheet, View, Image, TouchableOpacity, ScrollView, TextInput, SafeAreaView, ImageBackground, Modal,ActivityIndicator,KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import DatePicker from 'react-native-modern-datepicker';
import AddNewCardScreenController from './AddNewCardScreenController'
import Scale from '../../../components/src/Scale'
import * as IMG_CONST from './assets';
// Customizable Area End
export default class AddNewCardScreen extends AddNewCardScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.safeAreaView}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.safeImg} >
                    <View style={styles.safView}>
                        <TouchableOpacity testID='btnGoBack'
                            onPress={this.backButtonImage} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.backArrow} />
                        </TouchableOpacity>
                        <Text style={styles.headerTxt}>Card Details</Text>
                    </View>
                </ImageBackground>
            </View>
        )
    }
    renderCards = () => {
        return (
            <View style={styles.paymentViewStyle}>
                <Text style={styles.makeTextStyle}>Add Card</Text>
                <ImageBackground style={styles.cardViewStyle} source={IMG_CONST.addCardBackground}>
                    <View style={styles.cardtextViewStyle}>
                        <Text style={styles.cardTextStyle}>CARD HOLDER NAME</Text>
                        <Text style={styles.cardTextStyle}>VALID THRU</Text>
                    </View>
                    <View style={styles.tanyaViewStyle}>
                        <Text style={styles.tanyaTextStyle}>CARD HOLDER NAME</Text>
                        <Text style={styles.dateYearTextStyle}>MM / YYYY</Text>
                    </View>

                    <Text style={styles.numbertextStyle}>CARD NUMBER</Text>
                    <View style={styles.numberViewStyle}>
                        <Text style={styles.cardnumberTextStyle}>XXXX XXXX XXXX XXXX</Text>
                        <Image source={IMG_CONST.MASTERCARD_IMG} style={styles.cardImgStyle} />
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderCardForm = () => {
        return (
            <View>
                <Text style={styles.nameTextStyle}>Name on card</Text>
                <TextInput style={styles.cardNameInputStyle}
                    testID='cardName'
                    placeholder='Enter your name on the card'
                    placeholderTextColor={this.state.cardNameError ? "#FF6A6A" : "#193441"}
                    autoCapitalize='none'
                    value={this.state.cardName}
                    onChangeText={(text) => this.setState({ cardName: text, cardNameError: false })}
                />
                {this.state.cardNameError && <Text style={styles.cardNameText} >*Please Fill your the Card Name</Text>}
                <Text style={styles.nameTextStyle}>Card Number</Text>
                <TextInput style={styles.cardNameInputStyle}
                    testID='cardNumber'
                    placeholder='Enter your card number'
                    placeholderTextColor={this.state.cardnumberError ? "#FF6A6A" : '#193441'}
                    autoCapitalize='none'
                    maxLength={16}
                    value={this.state.cardNumber}
                    onChangeText={(text) => this.setState({ cardNumber: text, cardnumberError: false })}
                    keyboardType='number-pad'
                />
                {this.state.cardnumberError && <Text style={styles.carNnumberText} >*Fill your the Card number</Text>}
                <View style={styles.datePickerViewStyle}>
                    <Text style={styles.datePickerLabelStyle}>Expiration date</Text>
                    <View style={[styles.dateViewStyle, { borderBottomColor: this.state.expiryDateError ? "#FF6A6A" : '#193441', }]}>
                        <TouchableOpacity testID='selectExpiryDate' onPress={() => this.setState({ cardDatePicker: true })}>
                            <Image source={IMG_CONST.CALENDER_IMG} style={styles.calenderImageStyle} />
                        </TouchableOpacity>
                        <TextInput
                            testID='DateChart'
                            style={styles.selectDateTxtStyle}
                            placeholder='mm/yyyy'
                            placeholderTextColor='#7B898D'
                            autoCapitalize='none'
                            value={this.state.expiryDate.split(" ").reverse().join("/").toString()}
                            editable={false}
                        />
                    </View>
                    {this.state.expiryDateError && <Text style={styles.expireDateText} >*Please Fill Expiration Date</Text>}
                </View>
                <View>
                    <Text style={styles.cvvTextOfAddCard}>CVV</Text>
                    <View style={[styles.cvvNameViewOfAddCard, { borderColor: this.state.cVVError ? "#FF6A6A" : "#193441" }]}>
                        <TextInput style={styles.cardNameInputOfAdd}
                            testID='EnterCVV'
                            placeholder='Enter CVV again'
                            placeholderTextColor={this.state.cVVError ? "#FF6A6A" : '#193441'}
                            autoCapitalize='none'
                            keyboardType="numeric" 
                            value={this.state.cvvOfAddCard}
                            maxLength={3}

                            onChangeText={(text) => {
                                this.setState({ cvvOfAddCard: text, cVVError: false })
                            }}
                        />
                    </View>
                    {this.state.cVVError && <Text style={styles.carNnumberText} >*Invalid CVV, enter again</Text>}
                </View>
            </View>
        )
    }

    renderContinue = () => {
        return (
            <View>
                <TouchableOpacity testID='btnContinue' style={styles.addNewCardBtnStyle} onPress={this.AddCard} disabled={this.state.buttonDisabled}>
                    {this.state.isLoading ? <ActivityIndicator size="small" color='#FFFFFF' /> :
                        <Text style={styles.addNewCardTxtStyle}>Add Card</Text>
                    }
                </TouchableOpacity>
            </View>
        )
    }

    renderCardFormDatePickr = () => {
        if (this.state.cardDatePicker) {
            /* istanbul ignore next */
            return (
                <Modal
                    transparent={true}
                    animationType="fade"
                    visible={true}
                >
                    <View style={{
                        flex: 1,
                        marginTop:Scale(200),
                    }}>
                        <TouchableOpacity style={styles.addImageViewStyle} testID={"cardDatePicker"} onPress={() => this.setState({ cardDatePicker: false })}>
                            <Image source={IMG_CONST.ADD_IMG} style={styles.addImageStyle} />
                        </TouchableOpacity>
                        <DatePicker
                            testID={"DatePicker1"}
                            mode="monthYear"
                            selectorStartingYear={2000}
                            onMonthYearChange={(selectedDate: any) => this.setState({ expiryDate: selectedDate, expiryDateError: false })}
                            options={{ mainColor: '#3E606F', backgroundColor: '#fff' }}
                            style={styles.datePickerContainerStyle}
                        />
                    </View>
                </Modal>
            )
        } else return (<></>)
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.backgroundImg} style={styles.container}>
                {this.renderHead()}
                <KeyboardAvoidingView
                       style={styles.keyboardContainer}
                       behavior={this.isPlatformiOS()? 'padding' : undefined} 
                       keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0}
                   >
                <ScrollView  style={styles.scroll} showsVerticalScrollIndicator={false} >
                    {this.renderCards()}
                    {this.renderCardForm()}
                    {this.renderContinue()}
                    {this.renderCardFormDatePickr()}
                </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    scroll: {marginTop:Scale(-30)},
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1
    },
    safeAreaView: {
    },
    headerTxt: {
        fontSize: Scale(24),
        fontWeight: "700",
        color: "#FCFFF5",
        marginLeft: Scale(102)
    },
    safeImg: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop:Scale(30),
        paddingBottom:Scale(20)
    },
    safView: {
        flexDirection: 'row',
        width: Scale(380),
        marginLeft: Scale(15),
        alignItems: 'center',
        marginTop: Scale(-20)
    },
    backArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: "#FCFFF5",
        resizeMode: 'contain'
    },
    carNnumberText: {
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11),
        color: '#FF6A6A',
        marginLeft: Scale(20),
        marginTop: Scale(4)
    },
    cardNameText: {
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11),
        color: '#FF6A6A',
        marginLeft: Scale(20),
        marginTop: Scale(4)
    },
    expireDateText: {
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11),
        color: '#FF6A6A',
        marginLeft: Scale(8),
        marginTop: Scale(5)
    },
    centerLogoImg: {
        height: Scale(32),
        width: Scale(70),
        resizeMode: 'contain'
    },
    paymentViewStyle: {
        paddingTop:Scale(30)
    },
    makeTextStyle: {
        fontSize: Scale(32),
        fontWeight: '700',
        marginLeft: Scale(20),
        lineHeight: Scale(42.66),
        color: '#193441'
    },
    cardViewStyle: {
        borderWidth: 0.1,
        height: Scale(165),
        width: Scale(370),
        alignSelf: 'center',
        marginTop: Scale(30),
        borderRadius: Scale(20),
        backgroundColor: "#3E606F",
        overflow: "hidden"
    },
    cardtextViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    tanyaViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Scale(10)
    },
    cardTextStyle: {
        fontSize: Scale(8),
        marginTop: Scale(20),
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        fontWeight: '600',
        color: '#FCFFF5',
        lineHeight: Scale(11)
    },
    tanyaTextStyle: {
        fontSize: Scale(14),
        fontWeight: '700',
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        color: '#FCFFF5',
        lineHeight: Scale(19.07)
    },
    dateYearTextStyle: {
        fontSize: Scale(16),
        fontWeight: '500',
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        color: '#FCFFF5',
        lineHeight: Scale(19.07)
    },
    numbertextStyle: {
        marginTop: Scale(30),
        marginLeft: Scale(20),
        color: '#FCFFF5',
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11)
    },
    numberViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    cardnumberTextStyle: {
        fontSize: Scale(16),
        fontWeight: '500',
        marginLeft: Scale(20),
        color: '#FCFFF5',
        lineHeight: Scale(22)
    },
    cardImgStyle: {
        height: Scale(30),
        width: Scale(40),
        marginRight: Scale(20),
        resizeMode: 'contain'
    },
    nameTextStyle: {
        marginTop: Scale(20),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    cardNameInputStyle: {
        fontSize: Scale(12),
        fontWeight: '400',
        lineHeight: Scale(16.34),
        height:Scale(40),
        marginTop: Scale(8),
        borderBottomWidth: 0.5,
        marginHorizontal: Scale(20)
    },
    addNewCardBtnStyle: {
        borderWidth: 0.2,
        height: Scale(55),
        width: Scale(370),
        borderRadius: Scale(12),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#3E606F',
        alignSelf: 'center',
        marginVertical: Scale(50)
    },
    addNewCardTxtStyle: {
        fontSize: Scale(18),
        color: '#FCFFF5',
        fontWeight: '400'
    },
    datePickerContainerStyle: {
        borderRadius: Scale(20),
        marginLeft:Scale(20),
        marginTop:Scale(10),
        width: '90%',
        height:Scale(400)
    },
    datePickerViewStyle: {
        height: Scale(95),
        width: '90%',
        alignSelf: 'center',
    },
    datePickerLabelStyle: {
        fontSize: Scale(16),
        fontWeight: '600',
        marginTop: Scale(20),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    dateViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Scale(10),
        borderBottomWidth: 0.5,
    },
    calenderImageStyle: {
        height: Scale(20),
        width: Scale(20),
        marginRight: Scale(6)
    },
    selectDateTxtStyle: { padding: Scale(-8),height:Scale(40), color: "#193441" },
    addImageViewStyle: {
        backgroundColor: '#193441',
        height: Scale(30),
        width: Scale(30),
        borderRadius: Scale(20),
        position: 'absolute',
       right:Scale(15),
        zIndex: 100,
    },
    addImageStyle: {
        transform: [{ rotate: '45deg' }],
        height: Scale(30),
        width: Scale(30),
    },
    cvvTextOfAddCard: {
        marginTop: Scale(16),
        marginLeft: Scale(20),
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441'
    },
    cvvNameViewOfAddCard: {
        height: Scale(50),
        width: Scale(370),
        alignSelf: 'center',
        borderBottomWidth: 0.3,
        justifyContent: 'center',
        borderColor: '#193441'
    },
    cardNameInputOfAdd: {
        height:Scale(50),
        fontSize: Scale(12),
        fontWeight: '400',
        lineHeight: Scale(16.34),
        marginTop: Scale(10)
    },
})
// Customizable Area End