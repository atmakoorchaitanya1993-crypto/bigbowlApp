import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 40) / 3;

export default function MealMenu(){

const router = useRouter();
const params = useLocalSearchParams();

const [selectedVeg,setSelectedVeg] = useState(null);
const [selectedNonVeg,setSelectedNonVeg] = useState(null);

const vegPrices = {
Classic:130,
Deluxe:190,
Royal:260
};

const nonVegPrices = {
Classic:170,
Deluxe:240,
Royal:310
};

const renderRow = (label,value)=>(
<View style={styles.rowLine}>
<Text style={styles.rowLabel}>{label}</Text>
<Text style={styles.rowValue}>{value}</Text>
</View>
);

const renderCard = (data,selected,setSelected)=>{

const isSelected = selected===data.id;

return(

<View style={[styles.card,isSelected && styles.selectedCard]}>

<LinearGradient
colors={
data.name==="Classic"
? ["#E5E5E5","#C0C0C0"]
: data.name==="Deluxe"
? ["#FFD700","#FFC107"]
: ["#E0B084","#C48A5A"]
}
style={styles.ribbon}
>

<Text style={styles.ribbonText}>{data.name}</Text>

</LinearGradient>

<Text style={styles.price}>
₹{data.price} per plate
</Text>

{renderRow("Starter",data.starter)}
{renderRow("Main",data.main)}
{renderRow("Breads",data.breads)}
{renderRow("Rice",data.rice)}
{renderRow("Dessert",data.dessert)}
{renderRow("Accomp.",data.accomp)}
{renderRow("Total",data.total)}

<TouchableOpacity
style={styles.selectBtn}
onPress={()=>setSelected(data.id)}
>

<Text style={styles.selectText}>
{isSelected ? "Selected" : "Select Package"}
</Text>

</TouchableOpacity>

</View>

);

};

const vegData = [

{ id:"Classic", name:"Classic", price:130, starter:1, main:2, breads:1, rice:1, dessert:1, accomp:6, total:12 },

{ id:"Deluxe", name:"Deluxe", price:190, starter:2, main:3, breads:2, rice:1, dessert:1, accomp:6, total:15 },

{ id:"Royal", name:"Royal", price:260, starter:3, main:4, breads:2, rice:2, dessert:2, accomp:6, total:19 }

];

const nonVegData = [

{ id:"Classic", name:"Classic", price:170, starter:1, main:2, breads:1, rice:1, dessert:1, accomp:6, total:12 },

{ id:"Deluxe", name:"Deluxe", price:240, starter:2, main:3, breads:2, rice:1, dessert:1, accomp:6, total:15 },

{ id:"Royal", name:"Royal", price:310, starter:3, main:4, breads:2, rice:2, dessert:2, accomp:6, total:19 }

];

return(

<SafeAreaView style={styles.container}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:40}}
>

<Text style={styles.mainHeading}>
Meal Packages
</Text>

<Text style={styles.sectionTitle}>
🥗 Vegetarian Packages
</Text>

<View style={styles.row}>
{vegData.map(item=>renderCard(item,selectedVeg,setSelectedVeg))}
</View>

<Text style={styles.sectionTitle}>
🍗 Non-Veg Packages
</Text>

<View style={styles.row}>
{nonVegData.map(item=>renderCard(item,selectedNonVeg,setSelectedNonVeg))}
</View>

{/* CUSTOM BOX */}

<TouchableOpacity
style={styles.customBtn}
onPress={()=>router.push({
pathname:"/mealItemSelection",
params:{
...params,
custom:true,
vegPlates:params.vegPlates,
nonVegPlates:params.nonVegPlates
}
})}
>

<Text style={{fontWeight:"bold"}}>
Custom Meal Box
</Text>

</TouchableOpacity>

{/* CONTINUE */}

<TouchableOpacity
style={[
styles.continueBtn,
(!selectedVeg || !selectedNonVeg) && {opacity:0.5}
]}

disabled={!selectedVeg || !selectedNonVeg}

onPress={()=>router.push({

pathname:"/mealItemSelection",

params:{
...params,

vegPackage:selectedVeg,
nonVegPackage:selectedNonVeg,

vegPrice:vegPrices[selectedVeg],
nonVegPrice:nonVegPrices[selectedNonVeg],

vegPlates:params.vegPlates,
nonVegPlates:params.nonVegPlates
}

})}

>

<Text style={styles.continueText}>
Continue
</Text>

</TouchableOpacity>

<View style={{height:40}}/>

</ScrollView>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F5F5F5"
},

mainHeading:{
fontSize:22,
fontWeight:"bold",
textAlign:"center",
marginTop:80,
marginBottom:10
},

sectionTitle:{
fontSize:18,
fontWeight:"bold",
textAlign:"center",
marginVertical:15
},

row:{
flexDirection:"row",
justifyContent:"space-between",
paddingHorizontal:10
},

card:{
width:CARD_WIDTH,
backgroundColor:"#fff",
borderRadius:15,
padding:8,
elevation:3
},

selectedCard:{
borderWidth:2,
borderColor:"#F7B500"
},

ribbon:{
paddingVertical:6,
borderRadius:10,
alignItems:"center",
marginBottom:6
},

ribbonText:{
fontWeight:"bold",
fontSize:12
},

price:{
fontWeight:"bold",
marginBottom:8,
textAlign:"center",
fontSize:12
},

rowLine:{
flexDirection:"row",
justifyContent:"space-between",
marginVertical:1
},

rowLabel:{
fontSize:9
},

rowValue:{
fontSize:9,
fontWeight:"600"
},

selectBtn:{
backgroundColor:"#FFD700",
paddingVertical:4,
borderRadius:20,
alignItems:"center",
marginTop:6
},

selectText:{
fontWeight:"600",
fontSize:10
},

customBtn:{
backgroundColor:"#fff",
padding:18,
borderRadius:15,
marginHorizontal:20,
marginTop:20,
alignItems:"center",
elevation:2
},

continueBtn:{
backgroundColor:"#F7B500",
marginHorizontal:width*0.2,
padding:15,
borderRadius:30,
alignItems:"center",
marginTop:25
},

continueText:{
color:"#fff",
fontWeight:"bold",
fontSize:16
}

});