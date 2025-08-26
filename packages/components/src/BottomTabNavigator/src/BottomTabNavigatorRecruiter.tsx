import React from "react";
import { View, TouchableOpacity, Image, BackHandler } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import * as IMG_CONST from "./assets";
import scale, { verticalScale } from "../../../../framework/src/Scale";
import styles from "./BottomTabNavigatorStyle";
import StorageProvider from "../../../../framework/src/StorageProvider";

//*> Screens
import JobRecruiterListingScreen from "../../../../blocks/joblisting/src/JobRecruiterListingScreen";
import JobPostCreation from "../../../../blocks/postcreation/src/Recruiter/JobPostCreation";
import RecruiterProfileScreen from "../../../../blocks/settings2/src/Recruiter/RecruiterProfileScreen";
import RecruiterListedJob from "../../../../blocks/joblisting/src/Recruiter/RecruiterListedJob";

//*> Stacks
const HomeStack = createStackNavigator();

//*> Bottom Tab Navigator
const Tab = createBottomTabNavigator();

const handleBackButton = () => {
  BackHandler.exitApp();
  return true;
};

const BottomTabScreenRecruiter = (props: any) => (
  <Tab.Navigator
    initialRouteName="JobRecruiterListingScreen"
    tabBar={(props) => <MyTabBar {...props} />}
    // tabBarOptions={{
    //   style: { position: "absolute" },
    //   keyboardHidesTabBar: true,
    // }}
    screenOptions={{
      headerShown:false
    }}
  >
    <Tab.Screen
      name="JobRecruiterListingScreen"
      component={JobRecruiterListingScreen}
      listeners={{
        focus: () =>
          BackHandler.addEventListener("hardwareBackPress", handleBackButton),
        blur: () =>
          BackHandler.removeEventListener(
            "hardwareBackPress",
            handleBackButton
          ),
      }}
    />
    <Tab.Screen
      name="JobPostCreation"
      component={JobPostCreation}
      options={{}}
    />
    <Tab.Screen name="RecruiterListedJob" component={RecruiterListedJob} />
    <Tab.Screen
      name="RecruiterProfileScreen"
      component={RecruiterProfileScreen}
    />
  </Tab.Navigator>
);

export default BottomTabScreenRecruiter;

const renderBottomTabIcons = (iconIndex: any, isFocused: any, onPress: any) => {
  switch (iconIndex) {
    case 0:
      return (
        <Image
          source={isFocused ? IMG_CONST.homeActive : IMG_CONST.homeUnactive}
          style={{
            marginTop: isFocused ? verticalScale(5) : verticalScale(12),
            width: isFocused ? scale(42) : scale(24),  
            height: isFocused ? scale(42) : scale(24),
            tintColor: isFocused ? "#2ABDBD" : "grey",
            resizeMode: 'contain',
          }}
        />
      );
    case 1:
      return (
        <Image
          source={isFocused ? IMG_CONST.addJobActive : IMG_CONST.addJobDeactive}
          style={{
            marginTop: isFocused ? verticalScale(5) : verticalScale(12),
            width: isFocused ? scale(42) : scale(24),  
            height: isFocused ? scale(42) : scale(24),
            tintColor: isFocused ? "#2ABDBD" : "black",
            resizeMode: 'contain',
          }}
        />
      );
    case 2:
      return (
        <Image
          source={isFocused ? IMG_CONST.documentActive : IMG_CONST.documentUnactive}
          style={{
            marginTop: isFocused ? verticalScale(5) : verticalScale(12),
            width: isFocused ? scale(42) : scale(24),
            height: isFocused ? scale(42) : scale(24),
            tintColor: isFocused ? "#2ABDBD" : "grey",
            resizeMode: 'contain',
          }}
        />
      );
    case 3:
      return (
        <Image
          source={isFocused ? IMG_CONST.profileActive : IMG_CONST.profileUnactive}
          style={{
            marginTop: isFocused ? verticalScale(5) : verticalScale(12),
            width: isFocused ? scale(42) : scale(24),
            height: isFocused ? scale(42) : scale(24),
            tintColor: isFocused ? "#2ABDBD" : "grey",
            resizeMode: 'contain',
          }}
        />
      );
    default:
      return null;
  }
};

const MyTabBar = ({ state, descriptors, navigation }) => {
  console.log("@@@ Cart Navigation====", state);
  const focusedOptions = descriptors[state.routes[state.index].key].options;
  if (focusedOptions.tabBarVisible === false) {
    return null;
  }
  // Return the function to unsubscribe from the event so it gets removed on unmount
  //   return unsubscribe;
  // }, [navigation]);

  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        console.log("@@@ selected route name======", route.name);
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            console.log("@@@ Navigating");
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityStates={isFocused ? ["selected"] : []}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[styles.outerContainer]}
            activeOpacity={1}
            key={route.key}
          >
            <View style={{ flexDirection: "row" }}>
              <View
                style={[
                  styles.tabContainer,
                  {
                    backgroundColor: isFocused ? "#fff" : "#fff",
                    borderRightWidth: isFocused ? scale(2) : scale(0),
                  },
                ]}
              >
                {renderBottomTabIcons(index, isFocused, onPress)}
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
