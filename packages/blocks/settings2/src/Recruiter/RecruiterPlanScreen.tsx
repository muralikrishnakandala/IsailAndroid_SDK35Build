//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, ImageBackground, Image,FlatList,Platform } from 'react-native'
// Customizable Area Start
import React from 'react'
import Carousel, { Pagination } from 'react-native-snap-carousel';
import RecruiterPlanScreenController from './RecruiterPlanScreenController'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from "../assets"
import { deviceWidth } from '../../../../framework/src/Utilities';
import Icon from 'react-native-vector-icons/FontAwesome';
// Customizable Area End
export default class RecruiterPlanScreen extends RecruiterPlanScreenController {
  // Customizable Area Start
  renderHeadRecPlan = () => {
    return (
      <SafeAreaView style={styles.headerview8}>
        <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerimage8} >
          <View style={styles.safe_view8}>
            <TouchableOpacity testID='btnGoBack' style={styles.headerBack} onPress={() => this.props.navigation.goBack()}>
              <Image source={IMG_CONST.BackButton_img} style={styles.back_arrow8} />
            </TouchableOpacity>
            <View style={{alignItems:"center",justifyContent:'center',position:"absolute",width:"100%"}}>
              <Text style={{ color: "#fff", fontSize: Scale(24), fontWeight: '700' }}>Change Plan</Text>
            </View>
          </View>
        </ImageBackground>
      </SafeAreaView>
    )
  }

  /* istanbul ignore next */
  renderServices8 = ({ item, isActive }: { item: any, isActive: boolean }) => (
    <View style={[styles.serviceView8]}>
      <Icon
        testID='btnofIcon'
        style={styles.serviceTick8}
        name={'check-circle'}
        size={18}
        color={isActive ? '#FCFFF5' : '#36606A'}
      />
      <Text style={[styles.serviceTxt, isActive ? styles.serviceTxt : styles.inactiveSlideColor]}>{item.value}</Text>
    </View>
    );

  /* istanbul ignore next */
  _renderItem = ({ item, index }: { item: any, index: number }) => {
    const isActive = index === this.state.activeSlide;
    const plan = item.attributes;
    const descriptionArray = Object.entries(plan.description).map(([key, value]) => ({ key, value }));
    return (
      <View style={[styles.slideContainer8, isActive ? styles.activeSlide : styles.inactiveSlide]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
          <View>
            <Text style={[styles.slideTitle8, isActive ? styles.slideTitle8 : styles.inactiveSlideColor]}>{plan.name}</Text>
            <View style={styles.priceView8}><Text style={[styles.priceTxt, isActive ? styles.priceTxt : styles.inactiveSlideColor]}>${plan.price}</Text><Text style={[styles.monthTxt, isActive ? styles.monthTxt : styles.inactiveSlideColor]}>/mo</Text></View>
          </View>
          <Icon
            name={'check-circle'}
            color={isActive ? '#FCFFF5' : '#36606A'}
            size={23}
          />
        </View>
        <View style={styles.marginTop123}>
          <FlatList
            testID={`serviceList-${index}`}
            scrollEnabled={false}
            data={descriptionArray}
            renderItem={(props) => this.renderServices8({ ...props, isActive: isActive })}
          />
        </View>
      </View>
    );
  }

  renderPlan = () => {
    const { subscriptions } = this.state
    /* istanbul ignore next */
    return (
      <View style={{marginTop:Platform.OS ==='android' ? Scale(30):Scale(52)}}>
        <Text style={{...styles.selecttext8}}>Select your plans</Text>

        <Carousel
          testID="Carouselbtn"
          ref={(c) => { this._carousel = c; }}
          sliderWidth={deviceWidth}
          itemWidth={285}
          data={subscriptions}
          renderItem={this._renderItem}
          onSnapToItem={(index) => this.setState({ activeSlide: index })}
        >
          <View style={styles.padding301} />
        </Carousel>
        <Pagination
          dotsLength={subscriptions.length}
          dotStyle={styles.dotStyle}
          activeDotIndex={this.state.activeSlide}
          containerStyle={styles.dotsContainer}
          inactiveDotStyle={styles.inactiveDotStyle}
          inactiveDotScale={0.8}
          inactiveDotOpacity={0.6}
        />
      </View>
    )
  }

  /* istanbul ignore next */
  renderContinueRecruiterPlan = () => {
    let screenName = this.props?.route?.params?.screenName;
    return (
      <View>
        <TouchableOpacity style={styles.continueButton8} testID='btnContinue' onPress={() => {
          this.changePlanSubscription(this.state.subscriptions[this.state.activeSlide]?.id??"");
        }} >
          <Text style={styles.continueText8}>{ screenName == "subscriptionPlan" ? "Update Plan" :"Select Plan"}</Text>
        </TouchableOpacity>
      </View>
    )
  }
  // Customizable Area End

  render() {
    // Customizable Area Start
    /* istanbul ignore next */
    return (
      <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container88}>
        {this.renderHeadRecPlan()}
        <ScrollView showsVerticalScrollIndicator={false} bounces={false} style={{marginTop:Platform.OS === 'ios' ? Scale(152) : Scale(125)}}>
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
  container88: {
    flex: 1
  },
  headerBack:{zIndex:100},

  headerimage8: {
    height: Scale(160),
    width: "100%",
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    justifyContent: 'center'
  },
  headerview8: {
position:'absolute', height: Scale(122),width:'100%',
  },
  safe_view8: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Scale(-30)
  },

  headerlogo8: {
    height: Scale(32),
    width: Scale(70)
  },
  back_arrow8: {
    height: Scale(22),
    width: Scale(22),
    marginLeft:Scale(15)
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
    marginTop: Scale(10),
    marginBottom: Scale(25),
    borderRadius: Scale(12),
    backgroundColor: '#36606A',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selecttext8: {
    fontSize: Scale(32),
    fontWeight: '700',
    marginLeft: Scale(15),
    lineHeight: Scale(48),
    marginTop:Scale(-25)
  },

  slideContainer8: {
    backgroundColor: '#36606A',
    height: Scale(380),
    borderRadius: Scale(24),
    marginLeft: Scale(10),
    marginRight: Scale(10),
    padding: Scale(22),
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 12 },
    marginTop: Scale(30),
    shadowOpacity: 0.15,
    elevation: 3,
  },
  continueText8: {
    fontSize: Scale(18),
    fontWeight: '400',
    color: '#FCFFF5',
  },

  inactiveSlide: {
    marginTop: Scale(40),
    backgroundColor: "#FCFFF5",
    borderWidth: 1,
    borderColor: '#36606A',
    height: Scale(420)
  },
  activeSlide: {
    // Custom styles for active slide
  },
  slideTitle8: { fontSize: Scale(20), fontWeight: '700', color: '#FCFFF5' },
  priceView8: { flexDirection: 'row', alignItems: 'center', color: '#FCFFF5', marginTop: Scale(2) },

  marginTop123: { marginTop: Scale(12) },
  priceTxt: { fontSize: Scale(24), fontWeight: '800', color: '#FCFFF5' },
  inactiveSlideColor: { color: '#36606A' },
  monthTxt: { fontSize: Scale(18), color: '#FCFFF5' },
  inactiveRightTick: { backgroundColor: '#36606A' },
  serviceView8: { paddingVertical: Scale(5), flexDirection: 'row', alignItems: 'center' },

  dotStyle: {
    width: Scale(16),
    height: Scale(10),
    borderRadius: Scale(5),
    marginHorizontal: 0,
    backgroundColor: '#193441',
  },
  serviceTick8: { marginRight: Scale(8), alignItems: 'center' },
  serviceTxt: { color: '#FCFFF5', fontSize: Scale(16) },
  padding301: { padding: Scale(30)},
  dotsContainer: { marginTop: Scale(-15) },
  inactiveDotStyle: {
    width: Scale(10),
    backgroundColor: '#B9BDBD',
  },

})
// Customizable Area End