import React from "react";
// Customizable Area Start
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableWithoutFeedback,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { COLORS } from "../../../framework/src/Globals";
import { velocity9 } from "./assets";
import { Icon } from "react-native-elements";
// Customizable Area End

import PromoteContentController, {
  PromoteRes,
  Props,
  configJSON
} from "./PromoteContentController";

export default class PromoteContent extends PromoteContentController {
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    // Customizable Area End
  }

  // Customizable Area Start
      renderList = (data:PromoteRes[],title:string) =>{
      return(
  
        <View style={styles.container}>
        <View
                style={styles.headerContainer}
              >
                <Text
                  style={[
                    styles.title,
                     styles.light_theme_text,
                  ]}
                >
                  {title}
                </Text>
                {data.length > 3 &&
                  <TouchableOpacity>
                    <Text
                      style={styles.sell_all}
                    >
                      {"SeeAll"}
                    </Text>
                  </TouchableOpacity>
                }
              </View>
                <FlatList
                  testID="PromoteContentList"
                  showsVerticalScrollIndicator={false}
                  data={data.slice(0, 3)}
                  renderItem={({ item }:{item:PromoteRes}) => {
                    return (
                     <TouchableOpacity
                     style={[styles.card_container, styles.light_theme]}
                   >
                     <View style={{ flexDirection: "row" }}>
                       <View style={{
                         alignSelf: "center", overflow: 'hidden', borderRadius: 8,
                         marginLeft: 5,
                       }}>
                         <Image
                           source={{ uri: item.attributes.content.attributes.image || "" }}
                           style={{
                             width: 62,
                             height: 62,
                             alignSelf: "center",
                             backgroundColor: '#EEE'
                           }}
                         />
                       </View>
  
                       <View style={{ flex: 1, justifyContent: "flex-start" }}>
                         <View style={{ flexDirection: 'row', marginBottom: 5, width: '90%', overflow: 'hidden' }}>
                           <Image
                             source={velocity9}
                             style={{ width: 18, height: 18, marginStart: 9 }}
                           />
                         </View>
                         <Text
                           numberOfLines={2}
                           style={{
                             fontSize: 14,
                             color: "rgb(26,26,26)",
                             marginStart: 10,
                           }}
                         >
                           {item.attributes.content.attributes.name}
                         </Text>
                       </View>
                     </View>
                   </TouchableOpacity>
                    );
                  }}
                />
       </View>
      )
    }
  // Customizable Area End

  render() {


  


    return (
      //Merge Engine DefaultContainer
      <SafeAreaView style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="always" style={styles.container}>
        <TouchableWithoutFeedback
          testID="btnHideKeyboard"
          onPress={this.onPressTouchableFeedBack}
        >
          {/* Customizable Area Start */}
          {/* Merge Engine UI Engine Code */}
         
                    <>
                        {this.state.isLoading && (
                           <ActivityIndicator />
                        )}
                        <View style={[styles.container, { backgroundColor: 'white'}]}>

                            <View style={styles.header}>
                            <TouchableOpacity style={styles.headerItemCont} onPress={this.onGoback}>
                               <Icon
                                 name="keyboard-backspace"
                                 size={22}
                                 type="material"
                                 color={'#9b9b9b'}
                               />
                             </TouchableOpacity>
                              <Text style={styles.txtHeaderTitle}>{"PromotedContent"}</Text>
                              <View style={styles.headerItemCont} />
                            </View>

                            {this.renderList(this.state.articlesContent,"ArticlesNews")}
                            {this.renderList(this.state.blogContent,"Blogs")}
                            {this.renderList(this.state.ebooksContent,"EBooks")}
                            {this.renderList(this.state.videoFullContent,"Videos")}
                            {this.renderList(this.state.videoShortContent,"Videos")}
                            {this.renderList(this.state.liveStrimingContent,"LiveStream")}
                            {this.renderList(this.state.audioPoscastContent,"Podcast")}
                        </View>
                    </>

          {/* Merge Engine UI Engine Code */}
          {/* Customizable Area End */}
        </TouchableWithoutFeedback>
      </ScrollView>
      </SafeAreaView>
      //Merge Engine End DefaultContainer
    );
  }
}

// Customizable Area Start
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:COLORS.white,
  },
  innerContainer: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  headerContainer :{
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal:5,
  },
  header :{
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal:5,
    height:50,
    alignItems: 'center',
  },
  title: {
    marginBottom: 32,
    fontSize: 16,
    textAlign: "left",
    marginVertical: 8
  },
  topMargin10: {
    marginTop: 10
  },
  dark_theme_text: {
    color: "rgb(244, 139, 27)",
  },
  light_theme_text: {
    color: `rgb(79,79,79)`,
  },
  sell_all: {
    color: `rgb(34,34,34)`,
    textDecorationLine: "underline",
    fontSize: 12,
    alignSelf: "center",
    marginStart: 5,
    marginBottom: 2,
  },
  sell_all_themeblack: {
    color: `#EEE`,
    textDecorationLine: "underline",
    fontSize: 12,
    alignSelf: "center",
    marginStart: 5,
    marginBottom: 2,
  },
  card_container: {
    marginTop: 10,
    backgroundColor: "#ffffff",
    width: "98%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
    paddingBottom: 10,
    paddingTop: 10,
    borderRadius: 8,
    marginBottom: 5,
    alignSelf: "center",
  },
  dark_theme: {
    backgroundColor: "#292929",
  },
  light_theme: {
    backgroundColor: "#ffffff",
  },
  txtHeaderTitle:{
    color:'black',
  },
  headerItemCont:{width:50,height:50,alignItems: 'center',justifyContent: 'center',}
});
// Customizable Area End
