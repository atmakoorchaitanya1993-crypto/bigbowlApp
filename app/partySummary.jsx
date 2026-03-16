import { useLocalSearchParams, useRouter } from "expo-router";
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

export default function OrderSummary(){

const router = useRouter();
const params = useLocalSearchParams();

const vegPlates = Number(params.vegPlates || 0);
const nonVegPlates = Number(params.nonVegPlates || 0);

const vegPackage = params.vegPackage || "";
const nonVegPackage = params.nonVegPackage || "";

const getPrice = (pkg,type)=>{

const name = pkg.toLowerCase();

if(type==="veg"){
if(name.includes("Classic")) return 300;
if(name.includes("Deluxe")) return 550;
if(name.includes("Royal")) return 800;
}

if(type==="nonveg"){
if(name.includes("Classic")) return 400;
if(name.includes("Deluxe")) return 650;
if(name.includes("Royal")) return 900;
}

return 0;
};

const vegPrice = getPrice(vegPackage,"veg");
const nonVegPrice = getPrice(nonVegPackage,"nonveg");

const vegAmount = vegPrice * vegPlates;
const nonVegAmount = nonVegPrice * nonVegPlates;

const subTotal = vegAmount + nonVegAmount;

const delivery = 1500;

const gst = Math.round((subTotal + delivery) * 0.18);
const discount = Math.round((subTotal + delivery) * 0.15);

const totalCost = subTotal + delivery + gst - discount;

return(

<SafeAreaView style={styles.container}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:40}}
>

<Text style={styles.title}>Checkout</Text>

<View style={styles.card}>

<View style={styles.row}>
<Text style={styles.label}>
Veg Menu ({vegPackage}) ₹{vegPrice} × {vegPlates}
</Text>

<Text style={styles.price}>
₹{vegAmount.toLocaleString()}
</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>
Non-Veg Menu ({nonVegPackage}) ₹{nonVegPrice} × {nonVegPlates}
</Text>

<Text style={styles.price}>
₹{nonVegAmount.toLocaleString()}
</Text>
</View>

<View style={styles.divider}/>

<View style={styles.row}>
<Text style={styles.label}>Subtotal</Text>
<Text style={styles.price}>₹{subTotal.toLocaleString()}</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>Delivery Charge</Text>
<Text style={styles.price}>₹{delivery.toLocaleString()}</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>GST (18%)</Text>
<Text style={styles.price}>₹{gst.toLocaleString()}</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>Discount (15%)</Text>
<Text style={[styles.price,{color:"red"}]}>
- ₹{discount.toLocaleString()}
</Text>
</View>

<View style={styles.divider}/>

<View style={styles.row}>
<Text style={styles.totalText}>Total Payment</Text>
<Text style={styles.totalText}>
₹{totalCost.toLocaleString()}
</Text>
</View>

</View>

<TouchableOpacity
style={styles.payBtn}
onPress={()=>router.push({
pathname:"/cart",
params:{
...params,
type:"party",

vegPackage,
nonVegPackage,

vegPrice,
nonVegPrice,

vegPlates,
nonVegPlates,

deliveryCharge:delivery,
gst,
discount,
grandTotal:totalCost
}
})}
>

<Text style={styles.payText}>
Continue to Cart
</Text>

</TouchableOpacity>

</ScrollView>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F4F1ED",
paddingHorizontal:width*0.05
},

title:{
fontSize:26,
fontWeight:"bold",
textAlign:"center",
marginTop:80,
color:"#C89B00"
},

card:{
backgroundColor:"#fff",
borderRadius:15,
padding:20,
marginTop:25,
elevation:3
},

row:{
flexDirection:"row",
justifyContent:"space-between",
marginVertical:8,
flexWrap:"wrap"
},

label:{
fontSize:14,
flex:1
},

price:{
fontSize:14,
fontWeight:"600"
},

divider:{
height:1,
backgroundColor:"#ddd",
marginVertical:10
},

totalText:{
fontSize:18,
fontWeight:"bold"
},

payBtn:{
backgroundColor:"#F4C542",
padding:16,
borderRadius:30,
alignItems:"center",
marginTop:30,
marginHorizontal:width*0.15
},

payText:{
fontSize:18,
fontWeight:"bold"
}

});