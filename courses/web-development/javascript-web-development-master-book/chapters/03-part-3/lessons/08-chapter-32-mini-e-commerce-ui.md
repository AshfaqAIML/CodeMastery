---
lesson_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03-L08
title: "MINI E-COMMERCE UI"
chapter_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK-CH03
course_id: JAVASCRIPT-WEB-DEVELOPMENT-MASTER-BOOK
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 10
order: 8
tags: "javascript-for-web-development-master-book"
original_slug: "chapter-32-mini-e-commerce-ui"
---

**Summary.** This project builds a basic e-commerce interface using JavaScript. It demonstrates: Rendering products dynamically Managing cart functionality Updating UI in real-time Handling user interactions This is a practical project often expected in frontend roles.
**Prerequisites.** None recorded.

---

# MINI E-COMMERCE UI

## Introduction

This project builds a basic e-commerce interface using JavaScript. It demonstrates:

Rendering products dynamically

Managing cart functionality

Updating UI in real-time

Handling user interactions

This is a practical project often expected in frontend roles.

## Problem Statement

### Create a Mini E-commerce UI where a user can:

- View products

- Add products to cart

- Remove products from cart

- See total price

## Project Structure

### project/│├── index.html├── style.css└── script.js

## Step 1: HTML Structure

<!DOCTYPE html><html><head> <title>E-commerce</title></head><body><h2>Products</h2><div id="productList"></div><h2>Cart</h2><ul id="cartList"></ul><p id="total"></p><script src="script.js"></script></body></html>

## Step 2: Product Data

```js
let products = [ { id: 1, name: "Laptop", price: 50000 }, { id: 2, name: "Phone", price: 20000 }, { id: 3, name: "Headphones", price: 2000 }];let cart = [];
```

## Step 3: Display Products

```js
let productList = document.getElementById("productList");function renderProducts() { products.forEach(product => { let div = document.createElement("div"); div.innerHTML = ` ${product.name} - ₹${product.price} <button onclick="addToCart(${product.id})">Add</button> `; productList.appendChild(div); });}renderProducts();
```

## Step 4: Add to Cart

```js
function addToCart(id) { let product = products.find(p => p.id === id); cart.push(product); renderCart();}
```

## Step 5: Display Cart

```js
let cartList = document.getElementById("cartList");let totalEl = document.getElementById("total");function renderCart() { cartList.innerHTML = ""; let total = 0; cart.forEach((item, index) => { let li = document.createElement("li"); li.innerHTML = ` ${item.name} - ₹${item.price} <button onclick="removeFromCart(${index})">Remove</button> `; cartList.appendChild(li); total += item.price; }); totalEl.innerText = "Total: ₹" + total;}
```

## Step 6: Remove from Cart

```js
function removeFromCart(index) { cart.splice(index, 1); renderCart();}
```

## Explanation

- products array stores items

- cart array stores selected items

- renderProducts shows products

- renderCart updates cart UI and total

## Output

- Products displayed with Add button

- Cart updates dynamically

- Total price updates

## Full Combined Code

```js
let products = [ { id: 1, name: "Laptop", price: 50000 }, { id: 2, name: "Phone", price: 20000 }, { id: 3, name: "Headphones", price: 2000 }];let cart = [];let productList = document.getElementById("productList");let cartList = document.getElementById("cartList");let totalEl = document.getElementById("total");function renderProducts() { productList.innerHTML = ""; products.forEach(product => { let div = document.createElement("div"); div.innerHTML = ` ${product.name} - ₹${product.price} <button onclick="addToCart(${product.id})">Add</button> `; productList.appendChild(div); });}function addToCart(id) { let product = products.find(p => p.id === id); cart.push(product); renderCart();}function removeFromCart(index) { cart.splice(index, 1); renderCart();}function renderCart() { cartList.innerHTML = ""; let total = 0; cart.forEach((item, index) => { let li = document.createElement("li"); li.innerHTML = ` ${item.name} - ₹${item.price} <button onclick="removeFromCart(${index})">Remove</button> `; cartList.appendChild(li); total += item.price; }); totalEl.innerText = "Total: ₹" + total;}renderProducts();
```

## Real-World Enhancements

- Add quantity feature

- Store cart in localStorage

- Add product images

- Add search/filter

- Add checkout system

## Common Mistakes

- Not updating UI after cart change

- Incorrect indexing in remove

- Forgetting to clear previous elements

- Not calculating total properly

- Direct DOM manipulation without structure

## Interview Questions

- How does cart system work?

- How to manage state in JavaScript?

- How to optimize rendering?

- How to persist cart data?

- How to improve this project?

## Practice Exercises

- Add quantity to cart

- Store cart in localStorage

- Add product images

- Add search feature

- Improve UI

## Mini Practice Task

### Add feature:

- Show number of items in cart

## Challenge Task

### Build advanced e-commerce UI:

- Add product filtering

- Add cart persistence

- Add checkout page

