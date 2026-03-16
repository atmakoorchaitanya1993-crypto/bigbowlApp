import { LinearGradient } from "expo-linear-gradient";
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

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 40) / 3;

export default function Menu(){

const router = useRouter();
const params = useLocalSearchParams();

const [selectedVeg,setSelectedVeg] = useState(null);
const [selectedNonVeg,setSelectedNonVeg] = useState(null);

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

<Text style={styles.price}>{data.price} per plate</Text>

{renderRow("Starters",data.starters)}
{renderRow("Main",data.main)}
{renderRow("Breads",data.breads)}
{renderRow("Rice",data.rice)}
{renderRow("Biryani",data.biryani)}
{renderRow("Beverages",data.beverages)}
{renderRow("Desserts",data.desserts)}
{renderRow("Accomp.",data.accompaniments)}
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

{ id:"Classic", name:"Classic", price:300, starters:2, main:8, breads:2, rice:1, biryani:1, beverages:2, desserts:3, accompaniments:6, total:25 },

{ id:"Deluxe", name:"Deluxe", price:550, starters:3, main:10, breads:3, rice:2, biryani:4, beverages:4, desserts:4, accompaniments:6, total:36 },

{ id:"Royal", name:"Royal", price:800, starters:4, main:12, breads:4, rice:3, biryani:5, beverages:5, desserts:6, accompaniments:6, total:45 }

];

const nonVegData = [

{ id:"Classic", name:"Classic", price:400, starters:3, main:8, breads:2, rice:1, biryani:1, beverages:2, desserts:3, accompaniments:6, total:26 },

{ id:"Deluxe", name:"Deluxe", price:650, starters:4, main:10, breads:3, rice:2, biryani:4, beverages:4, desserts:4, accompaniments:6, total:37 },

{ id:"Royal", name:"Royal", price:900, starters:5, main:12, breads:4, rice:3, biryani:5, beverages:5, desserts:6, accompaniments:6, total:46 }

];

return(

<SafeAreaView style={styles.container}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:40}}
>

<Text style={styles.mainHeading}>
Party Box Packages
</Text>

<Text style={styles.sectionTitle}>
🍽 Vegetarian Packages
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

<TouchableOpacity
style={[
styles.continueBtn,
(!selectedVeg || !selectedNonVeg) && {opacity:0.5}
]}
disabled={!selectedVeg || !selectedNonVeg}
onPress={()=>router.push({
pathname:"/partyItemSelection",
params:{
vegPackage:selectedVeg,
nonVegPackage:selectedNonVeg,
vegPlates:params.vegPlates || 0,
nonVegPlates:params.nonVegPlates || 0,
step:"veg"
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

continueBtn:{
backgroundColor:"#F7B500",
marginHorizontal:width*0.2,
padding:15,
borderRadius:30,
alignItems:"center",
marginTop:30
},

continueText:{
color:"#fff",
fontWeight:"bold",
fontSize:16
}

});