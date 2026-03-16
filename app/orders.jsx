import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { supabase } from "../lib/supabase";

const { width } = Dimensions.get("window");

export default function Orders() {

const { phone } = useLocalSearchParams();
const [orders, setOrders] = useState([]);

useEffect(() => {
if (phone) fetchOrders();
}, [phone]);

const fetchOrders = async () => {

const { data, error } = await supabase
.from("orders")
.select("*")
.eq("user_phone", phone)
.order("created_at", { ascending: false });

if (error) {
console.log("Fetch error:", error);
return;
}

if (data) setOrders(data);

};

const getStatusColor = (status) => {

if (status === "Completed") return "green";
if (status === "Cancelled") return "red";
if (status === "Confirmed") return "#2E7D32";

return "#F57C00";

};

const openInvoice = (url) => {

if (!url) return;

const freshUrl = url + "?v=" + Date.now();

Linking.openURL(freshUrl);

};

return (

<SafeAreaView style={styles.safe}>

<ScrollView
contentContainerStyle={styles.container}
showsVerticalScrollIndicator={false}
>

<Text style={styles.title}>My Orders</Text>

{orders.length === 0 && (
<Text style={styles.noOrders}>No orders found</Text>
)}

{orders.map((order) => (

<View key={order.id} style={styles.card}>

<View style={styles.headerRow}>

<Text style={styles.orderId}>
Order #{order.invoice_number || order.id}
</Text>

<Text
style={[
styles.status,
{ color: getStatusColor(order.status) },
]}
>
{order.status}
</Text>

</View>

{/* Invoice */}

{order.invoice_url ? (

<TouchableOpacity
style={styles.invoiceBtn}
onPress={() => openInvoice(order.invoice_url)}
>

<Text style={styles.invoiceText}>
Download Invoice
</Text>

</TouchableOpacity>

) : (

<Text style={styles.noInvoice}>
Invoice not generated yet
</Text>

)}

<Text>
Date: {new Date(order.event_date).toLocaleDateString()}
</Text>

<Text>
Time: {order.event_time}
</Text>

<Text style={styles.section}>Veg Package</Text>

<Text>
{order.veg_package} - {order.veg_plates} plates
</Text>

<Text>₹{order.veg_total}</Text>

<Text style={styles.section}>Non-Veg Package</Text>

<Text>
{order.nonveg_package} - {order.nonveg_plates} plates
</Text>

<Text>₹{order.nonveg_total}</Text>

<View style={styles.divider} />

<Text>Delivery: ₹{order.delivery_charge}</Text>

<Text>GST: ₹{order.gst}</Text>

<Text>Discount: ₹{order.discount}</Text>

<Text style={styles.total}>
Grand Total: ₹{order.grand_total}
</Text>

<Text>Advance Paid: ₹{order.advance_paid}</Text>

<Text>Remaining: ₹{order.remaining_amount}</Text>

<Text style={styles.created}>
Ordered On:{" "}
{order.created_at
? new Date(order.created_at).toLocaleString()
: ""}
</Text>

</View>

))}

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
paddingHorizontal:width*0.05,
paddingBottom:40
},

title:{
fontSize:22,
textAlign:"center",
fontWeight:"bold",
marginTop:80,
marginBottom:20
},

noOrders:{
textAlign:"center",
color:"gray"
},

card:{
backgroundColor:"#fff",
padding:15,
borderRadius:15,
marginBottom:20
},

headerRow:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:10,
flexWrap:"wrap"
},

orderId:{
fontWeight:"bold",
fontSize:16
},

status:{
fontWeight:"bold"
},

invoiceBtn:{
backgroundColor:"#4CAF50",
padding:12,
borderRadius:8,
marginBottom:10,
alignItems:"center"
},

invoiceText:{
color:"#fff",
fontWeight:"bold"
},

noInvoice:{
color:"gray",
marginBottom:10
},

section:{
marginTop:10,
fontWeight:"bold"
},

divider:{
height:1,
backgroundColor:"#ddd",
marginVertical:10
},

total:{
fontSize:16,
fontWeight:"bold",
marginTop:10
},

created:{
marginTop:10,
fontSize:12,
color:"gray"
}

});