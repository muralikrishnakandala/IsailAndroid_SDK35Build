//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, ImageBackground, Image, Platform } from 'react-native'
// Customizable Area Start
import React from 'react'
//@ts-ignore
import Carousel, { Pagination } from 'react-native-snap-carousel';
import SignupYourPlanScreenController from './SignupYourPlanScreenController'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from "../assets"
import { deviceWidth } from '../../../../framework/src/Utilities';
import { FlatList } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/FontAwesome';
// Customizable Area End
export default class SignupYourPlanScreen extends SignupYourPlanScreenController {
  // Customizable Area Start
  renderHead = () => {
    return (
      <View style={styles.headerview}>
        <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerimage} >
          <View style={styles.safe_view}>
            <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
              <Image source={IMG_CONST.BackButton_img} style={styles.back_arrow} />
            </TouchableOpacity>
            <Image source={IMG_CONST.Centerlogo_img} style={styles.headerlogo} />
          </View>
        </ImageBackground>
      </View>
    )
  }

  renderServices = ({ item, isActive }: { item: any, isActive: boolean }) => (
    <View style={[styles.serviceView]}>
      <Icon
        name={'check-circle'}
        size={18}
        color={isActive ? '#FCFFF5' : '#36606A'}
        style={styles.serviceTick}
      />
      <Text style={[styles.serviceTxt, isActive ? styles.serviceTxt : styles.inactiveSlideColor]}>{item.value}</Text>
    </View>
  );

  _renderItem = ({ item, index }: { item: any, index: number }) => {
    const isActive = index === this.state.activeSlide;
    const plan = item.attributes;
    const descriptionArray = Object.entries(plan.description).map(([key, value]) => ({ key, value }));
    return (
      <View style={[styles.slideContainer, isActive ? styles.activeSlide : styles.inactiveSlide]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <Text style={[styles.slideTitle, isActive ? styles.slideTitle : styles.inactiveSlideColor]}>{plan.name}</Text>
            <View style={styles.priceView}><Text style={[styles.priceTxt, isActive ? styles.priceTxt : styles.inactiveSlideColor]}>${plan.price}</Text><Text style={[styles.monthTxt, isActive ? styles.monthTxt : styles.inactiveSlideColor]}>/mo</Text></View>
          </View>
          <Icon
            name={'check-circle'}
            size={23}
            color={isActive ? '#FCFFF5' : '#36606A'}
          />
        </View>
        <View style={styles.marginTop12}>
          <FlatList
            testID={`serviceList-${index}`}
            data={descriptionArray}
            renderItem={(props) => this.renderServices({ ...props, isActive: isActive })}
            keyExtractor={(item) => item?.key?.toString()}
            scrollEnabled={false}
          />
        </View>
      </View>
    );
  }

  renderPlan = () => {
    const { subscriptions } = this.state

    return (
      <View style={{marginTop:Platform.OS ==='android' ? Scale(10):Scale(20)}}>
        <Text style={{...styles.selecttext}}>Select your plans</Text>
        <Carousel
          ref={(c) => { this._carousel = c; }}
          data={subscriptions}
          renderItem={this._renderItem}
          sliderWidth={deviceWidth}
          itemWidth={285}
          //@ts-ignore
          onSnapToItem={(index) => this.setState({ activeSlide: index })}
        >
          <View style={styles.padding30} />
        </Carousel>
        <Pagination
          dotsLength={subscriptions.length}
          activeDotIndex={this.state.activeSlide}
          containerStyle={styles.dotsContainer}
          dotStyle={styles.dotStyle}
          inactiveDotStyle={styles.inactiveDotStyle}
          inactiveDotOpacity={0.6}
          inactiveDotScale={0.8}
        />
      </View>
    )
  }
  /*istanbul ignore next*/
  renderContinue = () => {
    return (
      <View>
        <TouchableOpacity testID='btnContinue' style={styles.continueButton} onPress={() => { this.makePayment()}} >
          <Text style={styles.continueText}>Select Plan</Text>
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
        <ScrollView showsVerticalScrollIndicator={false} bounces={false} style={{marginTop: Scale(125)}}> 
          {this.renderPlan()}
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
  headerview: {
    position:'absolute', height: Scale(122),width:'100%'
  },
  headerimage: {
    height: Scale(160),
    width: "100%",
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    justifyContent: 'center',
    paddingTop: Scale(30),
    paddingBottom: Scale(20)
  },
  safe_view: {
    flexDirection: 'row',
    width: Scale(220),
    marginLeft: Scale(15),
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Scale(-20)

  },
  back_arrow: {
    height: Scale(22),
    width: Scale(22)
  },
  headerlogo: {
    height: Scale(32),
    width: Scale(70)
  },
  monthtext: {
    alignSelf: 'flex-end',
    fontSize: Scale(25),
    fontWeight: '600',
    padding: Scale(15)
  },
  selecttext: {
    fontSize: Scale(32),
    fontWeight: '700',
    marginLeft: Scale(15),
    lineHeight: Scale(48)
  },
  continueButton: {
    borderWidth: 0.1,
    height: Scale(55),
    width: Scale(370),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Scale(10),
    marginBottom: Scale(25),
    borderRadius: Scale(12),
    backgroundColor: '#36606A'
  },
  continueText: {
    fontSize: Scale(18),
    fontWeight: '400',
    color: '#FCFFF5',
  },
  slideContainer: {
    backgroundColor: '#36606A',
    height: Scale(380),
    marginTop: Scale(30),
    borderRadius: Scale(24),
    marginLeft: Scale(10),
    marginRight: Scale(10),
    padding: Scale(22),
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 12 },
    shadowOpacity: 0.15,
    elevation: 3,
  },
  activeSlide: {
    // Custom styles for active slide
  },
  inactiveSlide: {
    marginTop: Scale(40),
    backgroundColor: "#FCFFF5",
    borderWidth: 1,
    borderColor: '#36606A',
    height: Scale(420)
  },
  slideTitle: { fontSize: Scale(20), fontWeight: '700', color: '#FCFFF5' },
  priceView: { flexDirection: 'row', alignItems: 'center', color: '#FCFFF5', marginTop: Scale(2) },
  priceTxt: { fontSize: Scale(24), fontWeight: '800', color: '#FCFFF5' },
  inactiveSlideColor: { color: '#36606A' },
  monthTxt: { fontSize: Scale(18), color: '#FCFFF5' },
  inactiveRightTick: { backgroundColor: '#36606A' },
  marginTop12: { marginTop: Scale(12) },
  serviceView: { paddingVertical: Scale(5), flexDirection: 'row', alignItems: 'center' },
  serviceTick: { marginRight: Scale(8), alignItems: 'center' },
  serviceTxt: { color: '#FCFFF5', fontSize: Scale(16) },
  padding30: { padding: Scale(30) },
  dotsContainer: { marginTop: Scale(-15) },
  dotStyle: {
    width: Scale(16),
    height: Scale(10),
    borderRadius: Scale(5),
    marginHorizontal: 0,
    backgroundColor: '#193441',
  },
  inactiveDotStyle: {
    width: Scale(10),
    backgroundColor: '#B9BDBD',
  }

})
// Customizable Area End