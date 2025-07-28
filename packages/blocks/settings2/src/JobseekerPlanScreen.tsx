//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, ScrollView, TouchableOpacity, ImageBackground, Image,FlatList,Platform } from 'react-native';
// Customizable Area Start
import React from 'react';
import JobseekerPlanScreenController from './JobseekerPlanScreenController';
import { deviceWidth } from '../../../framework/src/Utilities';
import Icon from 'react-native-vector-icons/FontAwesome';
import Scale from '../../../components/src/Scale';
import * as IMG_CONST from "./assets";
import Carousel, { Pagination } from 'react-native-snap-carousel';

// Customizable Area End
export default class JobseekerPlanScreen extends JobseekerPlanScreenController {
  // Customizable Area Start

  renderHeadRecPlan = () => {
    return (
      <SafeAreaView style={styles.headerviewContainer}>
        <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerimageContainer} >
          <View style={styles.safe_viewContainer}>
            <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()}>
              <Image source={IMG_CONST.BackButton_img} style={styles.back_arrowContainer} />
            </TouchableOpacity>
            <View style={{alignItems:"center",justifyContent:'center',width:"100%",position:"absolute"}}>
              <Text style={{ color: "#fff", fontWeight: '700', fontSize: Scale(24) }}>Change Plan</Text>
            </View>
          </View>
        </ImageBackground>
      </SafeAreaView>
    )
  }

  /* istanbul ignore next */
  renderServicesContainer = ({ item, isActive }: { item: any, isActive: boolean }) => (
    <View style={[styles.serviceViewContainer]}>
      <Icon
        testID='btnofIcon'
        style={styles.serviceTickContainer}
        size={18}
        color={isActive ? '#FCFFF5' : '#36606A'}
        name={'check-circle'}
      />
      <Text style={[styles.serviceTxt1, isActive ? styles.serviceTxt1 : styles.inactiveSlideColor]}>{item.value}</Text>
    </View>
  );

  /* istanbul ignore next */
  _renderItemContainer = ({ item, index }: { item: any, index: number }) => {
    const isActive = index === this.state.activeSlide;
    const plan = item.attributes;
    const descriptionArray = Object.entries(plan.description).map(([key, value]) => ({ key, value }));
    return (
      <View style={[styles.slideContainerContainer, isActive ? styles.activeSlide : styles.inactiveSlide]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
          <View>
            <Text style={[styles.slideTitleContainer, isActive ? styles.slideTitleContainer : styles.inactiveSlideColor]}>{plan.name}</Text>
            <View style={styles.priceViewContainer}><Text style={[styles.priceTxtContainer, isActive ? styles.priceTxtContainer : styles.inactiveSlideColor]}>${plan.price}</Text><Text style={[styles.monthTxt, isActive ? styles.monthTxt : styles.inactiveSlideColor]}>/mo</Text></View>
          </View>
          <Icon
            name={'check-circle'}
            size={23}
            color={isActive ? '#FCFFF5' : '#36606A'}
           
          />
        </View>
        <View style={styles.marginTopContainer}>
          <FlatList
            testID={`serviceList-${index}`}
            scrollEnabled={false}
            data={descriptionArray}
            renderItem={(props) => this.renderServicesContainer({ ...props, isActive: isActive })}
            keyExtractor={(item) => item.key.toString()}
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
        <Text style={{...styles.selecttextContainer,}}>Select your plans</Text>

        <Carousel
          testID="Carouselbtn"
          ref={(c) => { this._carouselJobseeker = c; }}   
          itemWidth={285}
          sliderWidth={deviceWidth}
          data={subscriptions}
          renderItem={this._renderItemContainer}
          onSnapToItem={(index) => this.setState({ activeSlide: index })}
        >
          <View style={styles.paddingContainer} />
        </Carousel>
        <Pagination
          dotsLength={subscriptions.length}
          dotStyle={styles.dotStyle}
          inactiveDotStyle={styles.inactiveDotStyle}
          activeDotIndex={this.state.activeSlide}
          containerStyle={styles.dotsContainer}
          inactiveDotScale={0.8}
          inactiveDotOpacity={0.6}
        />
      </View>
    )
  }

  /* istanbul ignore next */
  renderContinueRecruiterPlan = () => {
    return (
      <View>
        <TouchableOpacity style={styles.continueButtonContainer} testID='btnContinue' onPress={() => {
          this.JobseekerchangePlanSubscription(this.state.subscriptions[this.state.activeSlide]?.id??"");
        }} >
          <Text style={styles.continueTextContainer}>Select Plan</Text>
        </TouchableOpacity>
      </View>
    )
  }
  // Customizable Area End

  render() {
    // Customizable Area Start
    /* istanbul ignore next */
    return (
      <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.containerImageBack}>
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
  containerImageBack: {
    flex: 1
  },
  headerimageContainer: {
    height: Scale(122),
    width: "100%",
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    justifyContent: 'center'
  },
  headerviewContainer: {
    position:'absolute', height: Scale(122),width:'100%'
  },
  safe_viewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Scale(-20)

  },
  back_arrowContainer: {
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

  continueButtonContainer: {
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
  selecttextContainer: {
    fontSize: Scale(32),
    fontWeight: '700',
    marginLeft: Scale(15),
    lineHeight: Scale(48)
  },

  slideContainerContainer: {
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
  continueTextContainer: {
    fontSize: Scale(18),
    fontWeight: '400',
    color: '#FCFFF5',
  },
  slideTitleContainer: { fontSize: Scale(20), fontWeight: '700', color: '#FCFFF5' },
  priceViewContainer: { flexDirection: 'row', alignItems: 'center', color: '#FCFFF5', marginTop: Scale(2) },
  marginTopContainer: { marginTop: Scale(12) },
  monthTxt: { fontSize: Scale(18), color: '#FCFFF5' },
  inactiveRightTick: { backgroundColor: '#36606A' },
  priceTxtContainer: { fontSize: Scale(24), fontWeight: '800', color: '#FCFFF5' },
  inactiveSlideColor: { color: '#36606A' },
  serviceViewContainer: { paddingVertical: Scale(5), flexDirection: 'row', alignItems: 'center' },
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
  dotStyle: {
    width: Scale(16),
    height: Scale(10),
    borderRadius: Scale(5),
    marginHorizontal: 0,
    backgroundColor: '#193441',
  },
  paddingContainer: { padding: Scale(30) },
  serviceTickContainer: { marginRight: Scale(8), alignItems: 'center' },
  serviceTxt1: { color: '#FCFFF5', fontSize: Scale(16) },
  dotsContainer: { marginTop: Scale(-15) },
  inactiveDotStyle: {
    width: Scale(10),
    backgroundColor: '#B9BDBD',
  },

})
// Customizable Area End