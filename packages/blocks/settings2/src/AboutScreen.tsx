// @ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, ImageBackground
} from "react-native";
import Scale from "../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "./assets";

// Customizable Area End

import AboutScreenController, {
    Props,
} from "./AboutScreenController";

export default class AboutScreen extends AboutScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    renderHeader = () => {
        return (
            <>
                <View style={styles.renderHeaderMain}>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss}>
                        <TouchableOpacity style={{ top: Scale(4), right: Scale(15)}} testID={"btnGoAbout"} onPress={()=>this.props.navigation.goBack()}>
                            <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={{ fontSize: Scale(24), fontWeight: "700", color: '#FCFFF5', right: Scale(15)}}>About</Text>
                        <Text></Text>
                    </ImageBackground>
                </View>
            </>
        )
    }

    informationView = () => {
        return (
            <View style={{width:"90%",alignSelf:'center'}}>
                <View style={{ marginTop: Scale(32) }}>
                    <Text style={styles.headingTexts}>Name</Text>
                    <Text style={styles.subHeadingOfName}>johnny Hustle</Text>
                </View>

                <View style={{ marginTop: Scale(24) }}>
                    <Text style={styles.headingTexts}>Short Bio</Text>
                    <Text style={styles.subHeadingText}>Lorem ipsum dolor sit amet consectetur. In lectus dictumst dictumst facilisis curabitur. Viverra tellus pellentesque malesuada aenean vestibulum amet. Aliquam augue hendrerit mauris sed amet nec sit non senectus. Sit enim pulvinar convallis cras at.</Text>
                </View>

                <View style={{ marginTop: Scale(24) }}>
                    <Text style={styles.headingTexts}>Email</Text>
                    <Text style={styles.subHeadingText}>youremail@gmail.com</Text>
                </View>

                <View style={{ marginTop: Scale(24) }}>
                    <Text style={styles.headingTexts}>Phone</Text>
                    <Text style={styles.subHeadingText}>+91 - 98765 43210</Text>
                </View>

                <View style={{ marginTop: Scale(24) }}>
                    <Text style={styles.headingTexts}>Linkedin</Text>
                    <Text style={styles.subHeadingText}>linkedinprofile@linkedin.co</Text>
                </View>
            </View>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaView}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss}>
                        {this.renderHeader()}
                        {this.informationView()}
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView: { flex: 1 },
    backgroundCss: { flex: 1 },
    renderHeaderMain: { justifyContent: 'center' },
    backgroundHeaderCss: { height: Scale(120), width: '100%', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingTop:Scale(30) },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    headingTexts:{ color: "#193441", fontSize: Scale(14), fontWeight: '700' },
    subHeadingText:{ color: '#193441',fontSize:12,fontWeight:"400",marginTop:Scale(8) },
    subHeadingOfName:{ color: '#193441',fontSize:Scale(32),fontWeight:"400",top:Scale(8) }
})
// Customizable Area End