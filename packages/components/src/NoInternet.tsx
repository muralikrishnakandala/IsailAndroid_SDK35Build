import React, { lazy, useState } from "react"
import {
    TouchableOpacity,
    View,
    Text,
    Image,
    StyleSheet,
    Modal,
    ActivityIndicator
} from "react-native";
import Scale from "./Scale";
import Loader from "./Loader";

const NoInternet = () => {
  const [showModal,setShowModal] =  useState(false)

  let updateModalState = ()=>{
    setShowModal(true)
    setTimeout(()=>{
      setShowModal(false)
    },2000)
  }
    return (
      <View style={styles.mainView}>
              {showModal &&
              <Modal
                animationType="fade"
                transparent={true}
                visible={true}
                >
                <View style={{ flex: 1, backgroundColor: "#00000060",}}>
                  <View style = {styles.loaderViewStyle}><ActivityIndicator size={"large"} /></View > 
                </View>
              </Modal >
              
              }
              
              
              <Image style={styles.imageStyle} source={require("./no_internet.jpg")}/>
              <View>
              <Text style={styles.titleStyle}>{'Whoops !!'}</Text>
              <Text style={styles.subTitleStyle}>{'No Internet connection was found. Check your connection and try again.'}</Text>
              </View>
              <TouchableOpacity

            testID='btnRetry'
            style={styles.retryButtonStyle}
            onPress={updateModalState} >
            <Text style={styles.logText}>Retry</Text>
          </TouchableOpacity>
      </View>
    );
  };
  

 
  export default NoInternet;

  const styles = StyleSheet.create({
    mainView:{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center',
      marginHorizontal: Scale(30) 
    },
    loaderViewStyle:{
      flex:1,
      justifyContent: 'center', 
      alignItems: 'center',
    },
    imageStyle: {
      width:Scale(200),
      height:Scale(200),
      marginBottom: Scale(60),
    },
    logText: {
      fontSize: Scale(20),
      fontWeight: '400',
      color: '#FCFFF5',
      lineHeight: Scale(24.51),
    },
    retryButtonStyle: {
      position:"absolute",
      bottom:Scale(40),
      height: Scale(48),
      width: Scale(380),
      alignSelf: 'center',
      borderRadius: Scale(12),
      backgroundColor: '#3E606F',
      marginTop: Scale(48),
      alignItems: 'center',
      justifyContent: 'center'
    },
    subTitleStyle:{
      textAlign:"center",
      fontSize: Scale(18),
      fontWeight: '400',
      color: '#79888D',
      letterSpacing: Scale(1.5),
      lineHeight: Scale(24.51),
    },
    titleStyle:{
      textAlign:"center",
      fontSize: Scale(24),
      color: "#193441",
      fontWeight: '700', 
      letterSpacing: Scale(3),
      marginBottom: Scale(20)
    },
  
    
  });


  