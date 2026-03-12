// Get references to DOM elements
const itemInput = document.getElementById("item");
const quantityInput = document.getElementById("quantity");
const shoppingList = document.getElementById("ShoppingList");

// Helper: Get items from localStorage
function getItems() {
    let items = localStorage.getItem("shoppingCart");
    return items ? JSON.parse(items) : {};
}

// Helper: Save items to localStorage
function setItems(items) {
    localStorage.setItem("shoppingCart", JSON.stringify(items));
    displayItems();
}

// Display items in the table
function displayItems() {
    const items = getItems();
    shoppingList.innerHTML = "";

    if (Object.keys(items).length === 0) {
        shoppingList.innerHTML = `
            <tr>
                <td><i>empty</i></td>
                <td><i>empty</i></td>
            </tr>`;
        return;
    }

    for (const [item, quantity] of Object.entries(items)) {
        shoppingList.innerHTML += `
            <tr onclick="fillForm('${item}')">
                <td>${item}</td>
                <td>${quantity}</td>
            </tr>`;
    }
}

// Fill form when clicking an item in table
function fillForm(itemName) {
    const items = getItems();
    itemInput.value = itemName;
    quantityInput.value = items[itemName];
}

// Save a new item
function saveItem() {
    const item = itemInput.value.trim();
    const quantity = quantityInput.value.trim();

    if (!item || !quantity) {
        alert("Please enter both item and quantity.");
        return;
    }

    const items = getItems();

    if (items[item]) {
        alert("Item already exists. Use Update instead.");
        return;
    }

    items[item] = quantity;
    setItems(items);
    clearForm();
}

// Update an existing item
function updateItem() {
    const item = itemInput.value.trim();
    const quantity = quantityInput.value.trim();

    if (!item || !quantity) {
        alert("Please enter both item and quantity.");
        return;
    }

    const items = getItems();

    if (!items[item]) {
        alert("Item does not exist. Use Save first.");
        return;
    }

    items[item] = quantity;
    setItems(items);
    clearForm();
}

// Delete a single item
function deleteItem() {
    const item = itemInput.value.trim();

    if (!item) {
        alert("Enter the item name to delete.");
        return;
    }

    const items = getItems();

    if (!items[item]) {
        alert("Item does not exist.");
        return;
    }

    delete items[item];
    setItems(items);
    clearForm();
}

// Clear all items
function clearAll() {
    if (confirm("Are you sure you want to delete all items?")) {
        localStorage.removeItem("shoppingCart");
        displayItems();
        clearForm();
    }
}

// Clear the form inputs
function clearForm() {
    itemInput.value = "";
    quantityInput.value = "";
}

// Initial display on page load
displayItems();