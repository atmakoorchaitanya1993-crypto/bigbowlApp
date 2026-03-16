import { useState } from "react";
import {
    Alert,
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function SnackPackages(){

const router = useRouter();
const params = useLocalSearchParams();

const [selected,setSelected] = useState(null);

const renderCard=(name,price,items)=>(

<View
style={[
styles.card,
selected===name && styles.selected
]}
>

<Text style={styles.title}>{name}</Text>

<Text style={styles.price}>
₹ {price} per box
</Text>

<Text style={styles.items}>{items}</Text>

<TouchableOpacity
style={styles.selectBtn}
onPress={()=>setSelected(name)}
>

<Text style={{fontWeight:"bold"}}>
{selected===name?"Selected":"Select Package"}
</Text>

</TouchableOpacity>

</View>

);

const handleContinue=()=>{

if(!selected){
Alert.alert("Select a package");
return;
}

router.push({
pathname:"/snackItemSelection",
params:{
...params,
menu:selected.toLowerCase()
}
});

};

return(

<SafeAreaView style={styles.safe}>

<ScrollView
style={styles.container}
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:50}}
>

<Text style={styles.header}>Snack Box Packages</Text>

<View style={styles.row}>

{renderCard(
"Veg",
150,
"5 Veg Snacks + Beverage"
)}

{renderCard(
"NonVeg",
200,
"8 Mixed Snacks + Beverage"
)}

</View>

<View style={styles.customBox}>

{renderCard(
"Custom",
0,
"Build your own snack box"
)}

</View>

<TouchableOpacity
style={styles.button}
onPress={handleContinue}
>

<Text style={styles.btnText}>Continue</Text>

</TouchableOpacity>

</ScrollView>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

safe:{
flex:1,
backgroundColor:"#F4F4F6"
},

container:{
flex:1,
paddingHorizontal:width*0.05
},

header:{
fontSize:22,
fontWeight:"bold",
textAlign:"center",
marginTop:80,
marginBottom:20
},

row:{
flexDirection:"row",
justifyContent:"space-between"
},

customBox:{
marginTop:20
},

card:{
backgroundColor:"#fff",
padding:20,
borderRadius:15,
width:"48%"
},

selected:{
borderWidth:2,
borderColor:"#F4C542"
},

title:{
fontWeight:"bold",
fontSize:16
},

price:{
marginVertical:10
},

items:{
fontSize:12,
color:"#777"
},

selectBtn:{
backgroundColor:"#F4C542",
marginTop:10,
padding:10,
borderRadius:10,
alignItems:"center"
},

button:{
backgroundColor:"#F4C542",
marginTop:30,
padding:16,
borderRadius:30,
alignItems:"center",
marginHorizontal:width*0.2
},

btnText:{
fontWeight:"bold",
fontSize:16
}

});