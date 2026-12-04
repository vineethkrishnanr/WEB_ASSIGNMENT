let ItemName = "Laptop";
let price = 100;
let quantity = 20;
let discount = 10;
let total = price*quantity;
console.log("Subtotal: "+ price*quantity)
let discount_price = total*(1-(discount/100));
console.log("Price after discount: "+ discount_price)
let gst = 5;
let gst_price = discount_price*(1+(gst/100));
console.log("Price After GST: "+ gst_price)
let delivery = 50;
delivery_total = gst_price += delivery;
console.log("Price after delivery charge: "+ delivery_total)
let coupon = 30;
coupon_total = delivery_total -= coupon
console.log("Price after coupon discount: "+ coupon_total)
let free_delivery = coupon_total >= 1000
console.log("IS FREE DELIVERY ELIGIBLE: " + free_delivery )
let even = quantity % 2 == 0;
console.log("IS QUANTITY EVEN: " + even)
console.log("Type of ItemName: "+typeof(ItemName))
console.log("Type of Subtotal: "+typeof(total))
console.log("Type of FreeDelivery: "+typeof(free_delivery))