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

export default function MealSummary(){

const router = useRouter();
const params = useLocalSearchParams();

/* CHECK CUSTOM MENU */

const isCustom = params.customItems ? true : false;

/* GUEST COUNT */

const vegPlates = Number(params.vegPlates || 0);
const nonVegPlates = Number(params.nonVegPlates || 0);

const totalGuests = vegPlates + nonVegPlates;

/* PACKAGE PRICES */

const vegPrice = Number(params.vegPrice || 0);
const nonVegPrice = Number(params.nonVegPrice || 0);

/* CUSTOM PRICE */

const customPrice = Number(params.price || 0);

/* CALCULATIONS */

const vegAmount = vegPrice * vegPlates;
const nonVegAmount = nonVegPrice * nonVegPlates;

const customAmount = customPrice * totalGuests;

const subTotal = isCustom
? customAmount
: vegAmount + nonVegAmount;

const delivery = 1500;

const gst = Math.round((subTotal + delivery) * 0.18);
const discount = Math.round((subTotal + delivery) * 0.15);

const totalPayment = subTotal + delivery + gst - discount;

return(

<SafeAreaView style={styles.container}>

<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{paddingBottom:40}}
>

<Text style={styles.title}>Order Summary</Text>

<View style={styles.card}>

{/* PACKAGE MODE */}

{!isCustom && (

<>

<View style={styles.row}>
<Text style={styles.label}>
Veg {params.vegPackage} (₹{vegPrice} × {vegPlates})
</Text>

<Text style={styles.price}>
₹{vegAmount}
</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>
Non-Veg {params.nonVegPackage} (₹{nonVegPrice} × {nonVegPlates})
</Text>

<Text style={styles.price}>
₹{nonVegAmount}
</Text>
</View>

</>

)}

{/* CUSTOM MODE */}

{isCustom && (

<View style={styles.row}>
<Text style={styles.label}>
Custom Menu (₹{customPrice} × {totalGuests})
</Text>

<Text style={styles.price}>
₹{customAmount}
</Text>
</View>

)}

<View style={styles.divider}/>

<View style={styles.row}>
<Text style={styles.label}>Subtotal</Text>
<Text style={styles.price}>₹{subTotal}</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>Delivery Charge</Text>
<Text style={styles.price}>₹{delivery}</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>GST (18%)</Text>
<Text style={styles.price}>₹{gst}</Text>
</View>

<View style={styles.row}>
<Text style={styles.label}>Discount (15%)</Text>
<Text style={[styles.price,{color:"red"}]}>- ₹{discount}</Text>
</View>

<View style={styles.divider}/>

<View style={styles.row}>
<Text style={styles.total}>Total Payment</Text>
<Text style={styles.total}>₹{totalPayment}</Text>
</View>

</View>

<TouchableOpacity
style={styles.payBtn}
onPress={()=>router.push({
pathname:"/cart",
params:{
...params,
type:"meal",

vegPrice,
nonVegPrice,

vegPlates,
nonVegPlates,

customItems: params.customItems || "",
price: customPrice,
totalGuests,

deliveryCharge:delivery,
gst,
discount,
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
backgroundColor:"#F4F4F6",
paddingHorizontal:width*0.05
},

title:{
fontSize:24,
fontWeight:"bold",
textAlign:"center",
marginTop:80
},

card:{
backgroundColor:"#fff",
padding:20,
borderRadius:15,
marginTop:20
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
marginVertical:12
},

total:{
fontSize:18,
fontWeight:"bold"
},

payBtn:{
backgroundColor:"#F4C542",
padding:16,
borderRadius:25,
alignItems:"center",
marginTop:30,
marginHorizontal:width*0.15
},

payText:{
fontWeight:"bold",
fontSize:16
}

});