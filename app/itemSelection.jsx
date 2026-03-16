import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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

const { width } = Dimensions.get("window");

export default function ItemSelection(){

const router = useRouter();
const params = useLocalSearchParams();

const { vegPackage, nonVegPackage, step } = params;

const [selected,setSelected] = useState({});

/* PACKAGE DATA */

const packages={

Classicveg:{
title:"Classic Veg Menu Selection",
price:300,
limits:{ starters:3, main:8, rice:1, biryani:1, beverages:2, desserts:3 }
},

Deluxeveg:{
title:"Deluxe Veg Menu Selection",
price:550,
limits:{ starters:4, main:10, rice:2, biryani:2, beverages:3, desserts:4 }
},

Royalveg:{
title:"Royal Veg Menu Selection",
price:800,
limits:{ starters:5, main:12, rice:2, biryani:3, beverages:4, desserts:5 }
},

Classicnonveg:{
title:"Classic Non-Veg Menu Selection",
price:400,
limits:{ starters:3, main:8, rice:1, biryani:1, beverages:2, desserts:2 }
},

Deluxenonveg:{
title:"Deluxe Non-Veg Menu Selection",
price:650,
limits:{ starters:4, main:10, rice:2, biryani:2, beverages:3, desserts:3 }
},

Royalnonveg:{
title:"Royal Non-Veg Menu Selection",
price:900,
limits:{ starters:5, main:12, rice:2, biryani:3, beverages:4, desserts:4 }
}

};

const getPackageKey=()=>{

if(step==="veg"){
return (vegPackage || "Classic")+"veg";
}

if(step==="nonveg"){
return (nonVegPackage || "Classic")+"nonveg";
}

return "Classicveg";

};

const currentPackage = packages[getPackageKey()];

/* MENU DATA */

const vegMenu={
starters:["Paneer Tikka","Veg Manchurian","Veg Spring Roll","Corn Cheese Balls","Hara Bhara Kebab","Paneer 65","Veg Seekh Kebab"],
main:["Paneer Butter Masala","Palak Fry","Bendi Fry","Dal Tadka","Palak Paneer","Veg Kolhapuri","Malai Kofta","Kadai Paneer","Mixed Veg Curry","Chana Masala","Aloo Mutter","Paneer Do Pyaza","Veg Handi","Navratan Korma"],
rice:["Jeera Rice","Peas Pulao","Veg Fried Rice"],
biryani:["Veg Biryani","Paneer Biryani","Mushroom Biryani"],
beverages:["Nimbu Pani","Masala Chaas","Sweet Lassi","Mango Lassi","Cold Drink"],
desserts:["Gulab Jamun","Rasgulla","Ice Cream","Rasmalai","Gajar Halwa","Milk Shake"]
};

const nonVegMenu={
starters:["Chicken Tikka","Chicken 65","Fish Fry","Chicken Lollipop","Chicken Wings","Mutton Seekh Kebab","Prawn Fry"],
main:["Butter Chicken","Chicken Curry","Cheese Chicken","Mutton Rogan Josh","Egg Curry","Chicken Masala","Chicken Korma","Mutton Curry","Chicken Do Pyaza","Chicken Kolhapuri","Mutton Masala","Egg Masala","Chicken Handi"],
rice:["Jeera Rice","Egg Fried Rice","Chicken Fried Rice"],
biryani:["Chicken Biryani","Mutton Biryani","Egg Biryani"],
beverages:["Nimbu Pani","Masala Chaas","Sweet Lassi","Cold Drink","Buttermilk"],
desserts:["Gulab Jamun","Ice Cream","Rasmalai","Brownie","Fruit Custard","Milk Shake","Milk Kova"]
};

const menuData = step==="veg" ? vegMenu : nonVegMenu;

/* SELECT ITEM */

const toggleItem=(section,item,limit)=>{

const current = selected[section] || [];

if(current.includes(item)){
setSelected({...selected,[section]:current.filter(i=>i!==item)});
return;
}

if(current.length>=limit){
Alert.alert("Limit Reached","You can choose only "+limit+" items");
return;
}

setSelected({...selected,[section]:[...current,item]});

};

/* SECTION UI */

const renderSection=(title,items,limit)=>{

const selectedCount = selected[title]?.length || 0;

return(

<View style={styles.section}>

<View style={styles.sectionHeader}>
<Text style={styles.sectionTitle}>
{title.charAt(0).toUpperCase()+title.slice(1)} ({selectedCount}/{limit})
</Text>
</View>

<View style={styles.twoColumn}>

{items.map(item=>{

const isSelected = selected[title]?.includes(item);

return(

<TouchableOpacity
key={item}
style={[styles.itemRow,styles.columnItem]}
onPress={()=>toggleItem(title,item,limit)}
>

<Text style={styles.itemText}>{item}</Text>

<Ionicons
name={isSelected ? "checkbox" : "square-outline"}
size={18}
/>

</TouchableOpacity>

);

})}

</View>

</View>

);

};

/* CHECK COMPLETE */

const allSelected = Object.keys(currentPackage.limits).every(section=>{
return (selected[section]?.length || 0) === currentPackage.limits[section];
});

/* PROCEED */

const handleProceed=()=>{

if(step==="veg"){

router.replace({
pathname:"/itemSelection",
params:{
...params,
step:"nonveg",
vegItems:JSON.stringify(selected)
}
});

}else{

router.replace({
pathname:"/orderSummary",
params:{
...params,
vegItems:params.vegItems,
nonVegItems:JSON.stringify(selected)
}
});

}

};

return(

<SafeAreaView style={styles.container}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:40}}
>

<Text style={styles.title}>{currentPackage.title}</Text>

<Text style={styles.price}>
₹ {currentPackage.price} per plate
</Text>

{renderSection("starters",menuData.starters,currentPackage.limits.starters)}
{renderSection("main",menuData.main,currentPackage.limits.main)}
{renderSection("rice",menuData.rice,currentPackage.limits.rice)}
{renderSection("biryani",menuData.biryani,currentPackage.limits.biryani)}
{renderSection("beverages",menuData.beverages,currentPackage.limits.beverages)}
{renderSection("desserts",menuData.desserts,currentPackage.limits.desserts)}

<View style={styles.accomp}>
<Text>Curd, Rasam, Fryums, Sambar, Papadam, Pickle, Salad</Text>
</View>

<TouchableOpacity
style={[
styles.proceedButton,
!allSelected && {opacity:0.5}
]}
disabled={!allSelected}
onPress={handleProceed}
>

<Text style={styles.proceedText}>
{step==="veg"?"Proceed to Non-Veg":"Proceed"}
</Text>

</TouchableOpacity>

</ScrollView>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8F2E6",
paddingHorizontal: width*0.05
},

title:{
marginTop:80,
fontSize:22,
fontWeight:"bold",
textAlign:"center"
},

price:{
textAlign:"center",
fontSize:18,
marginVertical:10
},

section:{
marginTop:25
},

sectionHeader:{
backgroundColor:"#F4C542",
alignSelf:"center",
paddingHorizontal:15,
paddingVertical:6,
borderRadius:6,
marginBottom:15
},

sectionTitle:{
fontWeight:"600"
},

twoColumn:{
flexDirection:"row",
flexWrap:"wrap",
justifyContent:"space-between"
},

columnItem:{
width:"48%"
},

itemRow:{
flexDirection:"row",
justifyContent:"space-between",
paddingVertical:10,
borderBottomWidth:0.5,
borderColor:"#ccc"
},

itemText:{
fontSize:13
},

accomp:{
marginTop:25,
alignItems:"center"
},

proceedButton:{
backgroundColor:"#F4C542",
marginTop:30,
padding:16,
borderRadius:12,
alignItems:"center"
},

proceedText:{
fontWeight:"bold",
fontSize:16
}

});