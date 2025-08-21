// require the eventBus and store from the respective files
const bus = require("./eventBus");

// make order:created event listener to log the order created
// console.log the following message: [EVT] order:created #<id of the order> for <customer name who created the order> (<order item> x<qty of the item ordered>)
const { createOrder, findById, list, setStatus } = require("./store");

bus.on("order:created", (order) => {
    console.log(`[EVT] order:created #${order.id} for ${order.customer} (${order.item} x${order.qty})`);
});


// make order:paid event listener to log the order paid
// if the order is not found, emit 'error' event with the message "Order not found"
// this event listener should transition the order to "paid" using store.setStatus function
// if the order is already shipped or canceled, emit 'error' event with the message "Invalid transition to paid"
// console.log the following message: [EVT] order:paid #<id of the order>
// emit "order:statusChanged" with the id and status=paid
bus.on("order:paid", (orderId) => {
    const order = findById(orderId);
    if (!order) {
        bus.emit("error", "Order not found");
        return;
    }
    if (order.status === "shipped" || order.status === "canceled") {
        bus.emit("error", "Invalid transition to paid");
        return;
    }
    setStatus(orderId, "paid");
    console.log(`[EVT] order:paid #${orderId}`);
    bus.emit("order:statusChanged", { 'id': orderId, 'status': "paid" });
});


// make order:packed event listener to log the order packed
// if the order is not found, emit 'error' event with the message "Order not found"
// if the order is not paid, emit 'error' event with the message "Pack requires status=paid"
// this event listener should transition the order to "packed" using store.setStatus function
// console.log the following message: [EVT] order:packed #<id of the order>
// emit "order:statusChanged" with the id and status=packed
bus.on("order:packed", (orderId) => {
    const order = findById(orderId);
    if (!order) {
        bus.emit("error", "Order not found");
        return;
    }
    if (order.status !== "paid") {
       bus.emit("error", "Pack requires status=paid");
        return;
    }
    setStatus(orderId, "packed");
    console.log(`[EVT] order:packed #${orderId}`);
    bus.emit("order:statusChanged", { 'id': orderId, 'status': "packed" });
});



// make order:shipped event listener to log the order shipped
// if the order is not found, emit 'error' event with the message "Order not found"
// if the order is not packed, emit 'error' event with the message "Ship requires status=packed"
// this event listener should transition the order to "shipped" using store.setStatus function
// console.log the following message: [EVT] order:shipped #<id of the order>
// emit "order:statusChanged" with the id and status=shipped
bus.on("order:shipped", (orderId) => {
    const order = findById(orderId);
    if (!order) {
        bus.emit("error", "Order not found");
        return;
    }
    if (order.status !== "packed") {
        bus.emit("error", "Ship requires status=packed");
        return;
    }
    setStatus(orderId, "shipped");
    console.log(`[EVT] order:shipped #${orderId}`);
    bus.emit("order:statusChanged", { 'id': orderId, 'status': "shipped" });
});

// make order:canceled event listener to log the order canceled
// if the order is not found, emit 'error' event with the message "Order not found"
// if the order is already shipped, emit 'error' event with the message "Cannot cancel shipped order"
// this event listener should transition the order to "canceled" using store.setStatus function
bus.on("order:canceled", (orderId) => {
    const order = findById(orderId);
    if (!order) {
        bus.emit("error", "Order not found");
        return;
    }
    if (order.status === "shipped") {
        bus.emit("error", "Cannot cancel shipped order");
        return;
    }
    setStatus(orderId, "canceled");
    console.log(`[EVT] order:canceled #${orderId} ❌`);
    bus.emit("order:statusChanged", { 'id': orderId, 'status': "canceled" });
});
// console.log the following message: [EVT] order:canceled #<id of the order> ❌
// emit "order:statusChanged" with the id and status=canceled

// make order:statusChanged event listener to log the order status changed
// console.log the following message: [EVT] statusChanged  #<id of the order> → <status of the order>
bus.on("order:statusChanged", ({ id, status }) => {
    console.log(`[EVT] statusChanged  #${id} → ${status}`);
});

// make error event listener to log the error
// console.log the following message: [ERR] <error message>
bus.on("error", (message) => {
    console.log(`[ERR] ${message}`);
});

// Export nothing; requiring this file attaches listeners


module.exports = {

};







