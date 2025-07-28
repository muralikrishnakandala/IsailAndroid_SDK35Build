import React from "react";
// Customizable Area Start
import {
  Dimensions,
  StyleSheet,
  Image,
  View
} from "react-native";
import MergeEngineUtilities from "../../utilities/src/MergeEngineUtilities";

// Merge Engine - import assets - Start
import * as IMG_CONST from './assets';
// Merge Engine - import assets - End

// Merge Engine - Artboard Dimension  - Start
let artBoardHeightOrg = 667;
let artBoardWidthOrg = 375;
// Merge Engine - Artboard Dimension  - End
// Customizable Area End

import SplashscreenController, { Props } from "./SplashscreenController";

export default class Splashscreen extends SplashscreenController {
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    Dimensions.addEventListener("change", e => {
      MergeEngineUtilities.init(
        artBoardHeightOrg,
        artBoardWidthOrg,
        Dimensions.get("window").height,
        Dimensions.get("window").width
      );
      this.forceUpdate();
    });
    // Customizable Area End
  }

  // Customizable Area Start
  // Customizable Area End

  render() {
    // Customizable Area Start
    // Merge Engine - render - Start
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#FFFCF7'
      },
      backgroundImage: {
        position: 'absolute',
        width: '100%',
        height: '100%',
      },
      overlayImage: {
        alignSelf: 'center',
      },
    });

    return (
      <View style={styles.container}>      
        <Image source={IMG_CONST.image_bg} style={styles.backgroundImage} />
        <Image source={IMG_CONST.imagebutton_logo} style={styles.overlayImage} />
      </View>

    );
    // Merge Engine - render - End
    // Customizable Area End
  }
  // Customizable Area Start
  // Customizable Area End
}
