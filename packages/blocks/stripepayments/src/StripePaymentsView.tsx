import * as React from "react";
// Customizable Area Start
import { StyleSheet, Text, TouchableOpacity, View, Image, ImageBackground, SafeAreaView, KeyboardAvoidingView, ScrollView, ActivityIndicator, TextInput } from "react-native";
import Scale from '../../../components/src/Scale';
import * as IMG_CONST from "./assets"
// Customizable Area End
import { configJSON, ViewProps } from "./StripePayments";

const StripePaymentsView: React.FC<ViewProps> = ({
  // Customizable Area Start
  testID,
  cardFieldProps,
  headerProps,
  utilityProps,
  stripePaymentProps,
  state,
  props,
  offlineAlert
  // Customizable Area End
}) => {
  return (
    // Customizable Area Start
    <ImageBackground source={IMG_CONST.BACKGROUND_IMG} style={styles.screenContainer}>
      <>
        <SafeAreaView style={styles.safeAreaViewStyle} testID={testID}>
          <ImageBackground source={IMG_CONST.SAFE_IMG} style={styles.headerBackgroundImg} >
            <View style={styles.headerView}>
              <TouchableOpacity testID='btnGoBack' onPress={headerProps.onBackPress} >
                <Image source={IMG_CONST.BUTTONBACK_IMG} style={styles.navigateBackIcon} />
              </TouchableOpacity>
              <Image source={IMG_CONST.CENTERLOGO_IMG} style={styles.brandLogo} />
            </View>
          </ImageBackground>
        </SafeAreaView>
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={utilityProps.isPlatformiOS() ? 'padding' : undefined}
          keyboardVerticalOffset={utilityProps.isPlatformiOS() ? 5 : 0}>
          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
            <View>
              <Text testID='style' style={{ ...styles.makeText, paddingTop: utilityProps.isPlatformiOS() ? Scale(20) : 0 }}>Make Payment</Text>
              {state.cardSelectedArray?.map((item: any) => {
                return (
                  item?.attributes?.default &&
                  <TouchableOpacity activeOpacity={0.6} style={styles.cardView} testID={"cardClickPayment"}>
                    <View style={styles.cardtextView}>
                      <Text style={styles.cardLabel}>CARD HOLDER NAME</Text>
                      <Text style={styles.cardLabel}>VALID THRU</Text>
                    </View>
                    <View style={styles.expiryView}>
                      <Text style={styles.cardHolderName}>{item?.attributes?.billing_details?.name}</Text>
                      <Text style={styles.cardExpiryLabel}>MM / YYYY</Text>
                    </View>

                    <Text style={styles.cardNumberLabel}>CARD NUMBER</Text>
                    <View style={styles.cardNumberView}>
                      <Text style={styles.cardNumberValue}>XXXX XXXX XXXX {item?.attributes?.card?.last4}</Text>
                      <Image source={IMG_CONST.MASTERCARD_IMG} style={styles.cardBrand} />
                    </View>
                  </TouchableOpacity>
                )
              })}
              {props.route.params.screenName !== "advertisingPlan" &&
                <View style={styles.cardView}>
                  <View style={styles.cardtextView}>
                    <Text style={styles.cardLabel}>CARD HOLDER NAME</Text>
                    <Text style={styles.cardLabel}>VALID THRU</Text>
                  </View>
                  <View style={styles.expiryView}>
                    <Text style={styles.cardHolderName}>{cardFieldProps.name.length ? cardFieldProps.name.toUpperCase() : "CARD HOLDER NAME"}</Text>
                    <Text style={styles.cardExpiryLabel}>MM / YYYY</Text>
                  </View>

                  <Text style={styles.cardNumberLabel}>CARD NUMBER</Text>
                  <View style={styles.cardNumberView}>
                    <Text style={styles.cardNumberValue}>XXXX XXXX XXXX XXXX</Text>
                    <Image source={IMG_CONST.MASTERCARD_IMG} style={styles.cardBrand} />
                  </View>
                </View>
              }
            </View>
            <TouchableOpacity testID='promoBtnContinue' style={[styles.promoContinueButton, { backgroundColor: "#3E606F", marginTop: Scale(10), alignSelf: 'flex-end', right: Scale(22) }]} onPress={offlineAlert}
                disabled={state.OfflineLoader}>
                <Text style={styles.continueText}>Offline Payment</Text>
            </TouchableOpacity>
            {state.OfflineLoader ? <View style={{ marginTop: Scale(50) }} ><ActivityIndicator size={"large"} color='#3E606F' /></View> :
              <>
                <View>
                  <Text style={styles.nameText}>Name on card</Text>
                  <View style={styles.cardNameView}>
                    <TextInput style={styles.cardNameInput}
                      testID='paymentCardName'
                      placeholder='Enter your name on the card'
                      placeholderTextColor='#193441'
                      autoCapitalize='none'
                      editable={!state.CardClickPayment}
                      value={cardFieldProps.name}
                      onChangeText={cardFieldProps.changeName}
                    />
                  </View>
                  {state.nameError && <Text style={styles.carNnumberText} >*Entered card holder name</Text>}
                
                  <TouchableOpacity testID='btnContinue' disabled={!stripePaymentProps.loading} style={styles.continueButton} onPress={() => stripePaymentProps.pay()}>
                    {!stripePaymentProps.loading ? <ActivityIndicator size={"small"} color='#FFFCF7' /> : <Text style={styles.continueText}>Continue</Text>}
                  </TouchableOpacity>
                </View>
              </>
            }
          </ScrollView>
        </KeyboardAvoidingView>
      </>
    </ImageBackground>
    // Customizable Area End
  );
};

const styles = StyleSheet.create({
  // Customizable Area Start
  screenContainer: {
    flex: 1
  },
  safeAreaViewStyle: {
    // height: Scale(122)
    marginBottom: Scale(-30)
  },
  headerBackgroundImg: {
    height: Scale(122),
    width: "100%",
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    justifyContent: 'center',
  },
  headerView: {
    flexDirection: 'row',
    width: Scale(220),
    marginLeft: Scale(15),
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Scale(-20)
  },
  navigateBackIcon: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#FCFFF5",
    resizeMode: 'contain'
  },
  brandLogo: {
    height: Scale(32),
    width: Scale(70),
    resizeMode: 'contain'
  },
  keyboardContainer: { flex: 1 },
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
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  cardLabel: {
    fontSize: Scale(8),
    marginTop: Scale(20),
    paddingLeft: Scale(20),
    paddingRight: Scale(20),
    fontWeight: '600',
    color: '#FCFFF5',
    lineHeight: Scale(11)
  },
  cardHolderName: {
    fontSize: Scale(14),
    fontWeight: '700',
    paddingLeft: Scale(20),
    paddingRight: Scale(20),
    color: '#FCFFF5',
    lineHeight: Scale(19.07)
  },
  cardExpiryLabel: {
    fontSize: Scale(16),
    fontWeight: '500',
    paddingLeft: Scale(20),
    paddingRight: Scale(20),
    color: '#FCFFF5',
    lineHeight: Scale(19.07)
  },
  expiryView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Scale(10)
  },
  cardNumberLabel: {
    marginTop: Scale(30),
    marginLeft: Scale(20),
    color: '#FCFFF5',
    fontSize: Scale(8),
    fontWeight: '600',
    lineHeight: Scale(11)
  },
  cardNumberView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    //marginTop: Scale(5),
  },
  cardNumberValue: {
    fontSize: Scale(16),
    fontWeight: '500',
    marginLeft: Scale(20),
    color: '#FCFFF5',
    lineHeight: Scale(22)
  },
  cardBrand: {
    height: Scale(30),
    width: Scale(40),
    marginRight: Scale(20),
    resizeMode: 'contain'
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
continueText: {
  fontSize: Scale(18),
  color: '#FCFFF5',
  fontWeight: '400'
},
card: {
  backgroundColor: '#FFFFFF',
  borderRadius: Scale(20),
  display:"flex",
  flexWrap:"wrap",
  height:200,
  flexDirection:"column"
},
cardContainer: {
  width: Scale(370),
  height: 50,
  marginVertical: 30,
  alignSelf:"center"
},
nameText: {
  marginTop: Scale(40),
  marginLeft: Scale(20),
  fontSize: Scale(16),
  fontWeight: '600',
  lineHeight: Scale(22),
  color: '#193441'
},
cardNameView: {
  height: Scale(50),
  width: Scale(370),
  alignSelf: 'center',
  borderBottomWidth: 0.3,
  justifyContent: 'center',
  borderColor: '#193441'
},
carNnumberText: {
  fontSize: Scale(8),
  fontWeight: '600',
  lineHeight: Scale(11),
  color: '#FF6A6A',
  marginLeft: Scale(20),
  marginTop: Scale(4)
},
cardNameInput: {
  fontSize: Scale(12),
  fontWeight: '400',
  lineHeight: Scale(16.34),
  marginTop: Scale(10)
},
  // Customizable Area End
});

export default StripePaymentsView;
