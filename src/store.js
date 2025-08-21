// An order: { id, customer, item, qty, status }   status ∈ "new" | "paid" | "packed" | "shipped" | "canceled"
let nextId = 1;
const orders = []; // keep simple for the exercise
const {bus} = require("./eventBus");


function createOrder(customer, item, qty) {
    // validate inputs (non-empty customer/item, qty > 0)
    // If invalid, return { ok:false, error:"message" }

    // Create a new order with the following properties:
    // id: nextId++,
    // customer: customer.trim(),
    // item: item.trim(),
    // qty: Number(qty),
    // status: "new"

    // Add the order to the orders array

    // Return { ok:true, order }
    if (!customer || !item || isNaN(qty) || qty <= 0) {
        return { 'ok': false, 'error': "Invalid input" };
    }
    const order = {
        'id': nextId++,
        'customer': customer.trim(),
        'item': item.trim(),
        'qty': Number(qty),
        'status': "new"
    };
    orders.push(order);
    return { 'ok': true, 'order': order };
}

function findById(id) {
    // classic loop to find the order by id from the orders array
    // Return the order if found, otherwise return null
    for (let i = 0; i < orders.length; i++) {
        if (orders[i].id === id) {
            return orders[i];
        }
    }
    return null;
}

function list() {
    // return a shallow copy of the orders array
    return [...orders];
}

function setStatus(id, newStatus) {
    // find the order by id from the orders array
    // if the order is not found, return { ok: false, error: "Order not found" }
    // if the order is found, update the status of the order to the newStatus
    // return { ok: true, order }
    const order = findById(id);
    if (!order) {
        return { ok: false, error: "Order not found" };
    }
    order.status = newStatus;
    return { 'ok': true, 'order': order };
}
module.exports = {
    createOrder,
    findById,
    list,
    setStatus
};

// export the functions to be used in the application

