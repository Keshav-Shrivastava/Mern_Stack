function placedOrder(Callback){
    console.log("Order is placed")

    setTimeout(()=>{
        console.log("Payment Has Received")
        Callback()
    },3000)
}

function preparingOrder(Callback){
    console.log("Order is Preparing")

    setTimeout(()=>{
        console.log("Order is ready to pickup")
        Callback()
    },3000)
}

function pickupOrder(){
    console.log("Delivery boy is on the way to pickup the order")

    setTimeout(()=>{
        console.log("I have picked up the order")
    },3000)
}

placedOrder(()=>{
    preparingOrder(()=>{
        pickupOrder()
    }) 
})