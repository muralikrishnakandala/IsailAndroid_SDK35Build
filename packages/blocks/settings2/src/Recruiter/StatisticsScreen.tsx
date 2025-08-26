//@ts-nocheck
import React from "react";
// Customizable Area Start
import {
    TouchableOpacity,
    SafeAreaView,
    View,
    StyleSheet,
    ImageBackground,
    Text,
    Image,
    Dimensions
} from "react-native";
import * as IMG_CONST from "../assets";
import Scale from "../../../../components/src/Scale";
import { LineChart } from "react-native-gifted-charts";
import {displayed, clicked,statistics} from "../config.js"
import Loader from "../../../../components/src/Loader";
// Customizable Area End

import StatisticsScreenController from "./StatisticsScreenController";

export default class StatisticsScreen extends StatisticsScreenController {

    renderStatisticsHeader = () => {
        return (
            <View style={styles.statisticsheaderview}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.statisticsHeaderImageStyle} >
                    <View style={styles.statisticsSafeView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.statisticsHeaderBackArrow} />
                        </TouchableOpacity>
                        <View style={styles.statisticsTextContainer}>
                            <Text style={styles.statisticsText}>{statistics}</Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderStatisticData = () => {
        return (
            <>
                <View style={styles.dataView}>
                    <Text style={styles.dataTitleTxt}>Total number of times Ad displayed</Text>
                    <Text style={styles.dataTxt}>{this.state.totalViewedInYear} times</Text>
                </View>
                <View style={styles.dataView}>
                    <Text style={styles.dataTitleTxt}>Total number of times Ad clicked</Text>
                    <Text style={styles.dataTxt}>{this.state.totalClickedInYear} times</Text>
                </View>
            </>
        )
    }
    
    renderGraph = ()=>{
       

        return (
            <View>  
                {this.state.viewedGraphPoints && this.state.clickedGraphPoints?<LineChart
                    data={this.state.arrayWithLargestCount===0?this.state.viewedGraphPoints:this.state.clickedGraphPoints}
                    data2={this.state.arrayWithLargestCount===1?this.state.viewedGraphPoints:this.state.clickedGraphPoints}
                    xAxisLabelTexts={this.xAxisLabel}
                    height={250}
                    width={Dimensions.get("window").width*.8}
                    dataPointsRadius1={4}
                    dataPointsRadius2={4}
                    noOfSections={5}
                    showVerticalLines
                    thickness1={3}
                    thickness2={3}
                    dataPointsWidth1={5}
                    dataPointsWidth2={5}
                    verticalLinesColor={'rgba(209, 219, 189, 1)'}
                    verticalLinesThickness={2}
                    xAxisColor={'rgba(209, 219, 189, 1)'}
                    xAxisThickness={2}
                    yAxisColor={'rgba(209, 219, 189, 1)'}
                    xAxisLength={(Dimensions.get("window").width*.8)/12.5*12}
                    yAxisThickness={2}
                    spacing={(Dimensions.get("window").width*.8)/12.5}
                    initialSpacing={(Dimensions.get("window").width*.8)/12.5}
                    color1={this.state.arrayWithLargestCount===0?'rgba(62, 96, 111, 1)':'rgba(145, 170, 157, 1)'}
                    color2={this.state.arrayWithLargestCount===1?'rgba(62, 96, 111, 1)':'rgba(145, 170, 157, 1)'}
                    curved
                    dataPointsColor1={this.state.arrayWithLargestCount===0?'rgba(62, 96, 111, 1)':'rgba(145, 170, 157, 1)'}
                    dataPointsColor2={this.state.arrayWithLargestCount===1?'rgba(62, 96, 111, 1)':'rgba(145, 170, 157, 1)'}
                    noOfVerticalLines={this.xAxisLabel.length}
                    textShiftX={0}
                    textFontSize={0}
                />:  <View style={styles.loaderStyle}><Loader loading={true} /></View> }

                <View style={styles.labelRow}> 
                        <View style={[styles.bulletStyle,styles.bg1]} />
                        <View style={styles.textViewStyle}><Text style={styles.bulletTextStyle}>{clicked}</Text></View>
                        <View style={[styles.bulletStyle,styles.bg2]} />
                        <View><Text  style={styles.bulletTextStyle}>{displayed}</Text></View>
                        <View></View>
                </View>
            </View>
        )
    }
    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
               
                <View style={styles.headerSafeAreaView}>
                    <ImageBackground source={IMG_CONST.Backgroung_img} resizeMode="cover" style={styles.headerBackground}>
                        {this.renderStatisticsHeader()}
                        {this.renderGraph()}
                        {this.state.totalViewedInYear>=0 && this.state.totalClickedInYear>=0? this.renderStatisticData():null}
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    headerSafeAreaView: { flex: 1 },
    headerBackground: { flex: 1 },
    bg1:{backgroundColor: 'rgba(145, 170, 157, 1)'},
    bg2:{backgroundColor: 'rgba(62, 96, 111, 1)'},
    loaderStyle:{ 
        height:250,
        width:Dimensions.get("window").width
    },
    statisticsHeaderImageStyle: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingBottom:Scale(20)
    },
    statisticsheaderview: {
        height: Scale(122)
    },
    statisticsSafeView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(-20)

    },
    textViewStyle:{
        marginRight:20
    },
    bulletTextStyle:{
        color: 'rgb(0,0,0)',
        fontSize:12,
        fontWeight:"400"
    },
    labelRow:{
        height:Scale(50),
        alignItems:"center",
        alignSelf:"center",
        paddingHorizontal:Scale(10),
        flexDirection:"row"
    },
    bulletStyle:{
        width: Scale(16),
        height: Scale(8),
        borderRadius:Scale(4),
        marginRight:Scale(5)
    },
    statisticsHeaderBackArrow: {
        height: Scale(22),
        width: Scale(22),
        marginLeft: Scale(15)
    },
    dataTitleTxt: {
        fontSize: Scale(16),
        fontWeight: '600',
        color: '#193441'
    },
    dataTxt: {
        fontSize: Scale(24),
        fontWeight: '700',
        color: '#193441'
    },
    dataView: {
        marginTop: Scale(10),
        marginHorizontal: Scale(20),
    },
    statisticsTextContainer:{ alignItems: "center", justifyContent: 'center', width: "100%" 
},statisticsText:{ color: "#fff", fontSize: Scale(24), fontWeight: '700' ,marginLeft:Scale(-80)}
})
// Customizable Area End