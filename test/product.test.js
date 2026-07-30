const request = require(`supertest`);
const mongoose = require(`mongoose`);
const Product = require(`../models/products`);
const app = require(`../app`);
require("dotenv").config({ path: ".env.test" });

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});
afterEach(async () => {
  await Product.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

test("should create a new product", async () => {
  const response = await request(app).post("/product").send({
    title: "Wireless Keyboard",
    description: "Bluetooth keyboard",
    category: "electronics",
    price: 49.99,
    quantity: 20,
  });

  expect(response.statusCode).toBe(201);

  expect(response.body.title).toBe("Wireless Keyboard");
  expect(response.body.description).toBe("Bluetooth keyboard");
  expect(response.body.category).toBe("electronics");
  expect(response.body.price).toBe(49.99);
  expect(response.body.quantity).toBe(20);
});

test("should return all product", async () => {
  await Product.create({
    title: "Wireless Keyboard",
    description: "Bluetooth  keyboard",
    category: "electronics",
    price: 49.99,
    quantity: 20,
  });

  await Product.create({
    title: "Radio",
    description: "FM , AM , Bluetooth ",
    category: "electronics",
    price: 3,
    quantity: 5,
  });

  const response = await request(app).get("/product");

  expect(response.statusCode).toBe(200);

  expect(response.body.length).toBe(2);
});

test("should return one product", async () => {
  const product = await Product.create({
    title: "Wireless Keyboard",
    description: "Bluetooth  keyboard",
    category: "electronics",
    price: 49.99,
    quantity: 20,
  });

  const response = await request(app).get(`/product/${product._id}`);

  expect(response.statusCode).toBe(200);

  expect(response.body.title).toBe("Wireless Keyboard");
});

test("should update a product", async () => {
  const product = await Product.create({
    title: "Wireless Keyboard",
    description: "Bluetooth  keyboard",
    category: "electronics",
    price: 49.99,
    quantity: 20,
  });

  const response = await request(app).put(`/product/${product._id}`).send({
    title: "Radio",
    description: "FM , AM , Bluetooth ",
    category: "electronics",
    price: 3,
    quantity: 5,
  });

  expect(response.statusCode).toBe(200);

  expect(response.body.title).toBe("Radio");
  expect(response.body.description).toBe("FM , AM , Bluetooth ");
  expect(response.body.category).toBe("electronics");
  expect(response.body.price).toBe(3);
  expect(response.body.quantity).toBe(5);
});

test("should delete a product", async () => {
  const product = await Product.create({
    title: "Radio",
    description: "FM , AM , Bluetooth ",
    category: "electronics",
    price: 3,
    quantity: 5,
  });

  const response = await request(app).delete(`/product/${product._id}`);

  expect(response.statusCode).toBe(200);

  const deletedProduct = await Product.findById(product._id);

  expect(deletedProduct).toBeNull();
});
