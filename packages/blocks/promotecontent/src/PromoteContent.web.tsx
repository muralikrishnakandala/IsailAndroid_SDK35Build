
import React from "react";
 // Customizable Area Start
import {
  Typography,
  Box
} from "@material-ui/core";
import PromoteContentController, {
  Props,
  configJSON,
  PromoteRes
} from "./PromoteContentController";




 // Customizable Area End


 



export class PromoteContent extends PromoteContentController {
  constructor(props: Props) {
    super(props);
     // Customizable Area Start
     // Customizable Area End
  }



  render() {
  // Customizable Area Start
  const renderBlogs =  (title:string, data: PromoteRes[])=>{


    return (
    <Box  flexDirection="column">
        <Box>
        <Typography variant="h1" style={webStyle.fontMd}>
         {title}
        </Typography>
        </Box>
        <Box flexDirection="column" style={webStyle.innerBox}>
          {data.length === 0 ? <Box>{configJSON.noData}</Box>:   data.map((item:PromoteRes)=> (
              
              
              <Box style={webStyle.width300}>
               <Box>
                 <img  height={150} width={150} src={item.attributes.content.attributes.image  as string} alt={item.attributes.content.attributes.name}/>
               </Box>
               <Box>
               <Box>  
                <Typography variant="h1" style={webStyle.fontSm}>
                {item.attributes.content.attributes.name}
                </Typography>
                </Box>
                <Typography variant="subtitle2" color="primary" >
                <span dangerouslySetInnerHTML={this.sanitizeAndRenderHTML(item.attributes.content.attributes.description)} />

              </Typography>
          
              </Box>   
              </Box>
          
          ))}
          </Box>              
        </Box>
    )
  }
    return (
      <Box flexDirection="column" style={webStyle.parentContainer}>
        {renderBlogs("Featured Blogs", this.state.blogContent)}
        {renderBlogs("Featured Articles", this.state.articlesContent)}
        {renderBlogs("Featured Ebooks", this.state.ebooksContent)}  
        {renderBlogs("Featured Videos", this.state.videoFullContent)}   
        {renderBlogs("Featured LiveStreaming", this.state.liveStrimingContent)}
        {renderBlogs("Featured ShortVideo", this.state.videoShortContent)}  
        {renderBlogs("Featured Audio Podcasts", this.state.audioPoscastContent)}       
      </Box>
    )
      // Customizable Area End
  }
}

  // Customizable Area Start


  const webStyle =  {
    parentContainer: {
      display:'flex', 
       gap:'10rem', 
      margin:"20px" 
    },
    fontMd:{
      fontSize:'22px', 
      fontWeight:600, 
      color:'black'
    },
    innerBox: {
      display:'flex', 
      gap:'3rem', 
      marginLeft:'22rem'
    },
    fontSm:{
      fontSize:'14px', 
      fontWeight:600, 
      color:'black'
    },
    width300:{
      width:'800px',
      display:"flex",
      gap:"2rem"
    }
   

  }

  export default PromoteContent;



     // Customizable Area End
