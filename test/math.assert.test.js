const assert = require("chai").assert;
const { add, subtract, multiply, divide, isEven } = require("../mylib");

describe("mylib.js (assert style)", () => {
  before(() => console.log("➡️ Starting assert tests..."));
  after(() => console.log("✅ Finished assert tests."));

  describe("add()", () => {
    it("should add two numbers correctly", () => {
      assert.equal(add(2, 3), 5);
    });
    it("should throw an error if inputs are not numbers", () => {
      assert.throws(() => add(2, "a"), "Inputs must be numbers");
    });
  });

  describe("subtract()", () => {
    it("should subtract numbers correctly", () => {
      assert.equal(subtract(5, 3), 2);
    });
  });

  describe("multiply()", () => {
    it("should multiply numbers correctly", () => {
      assert.equal(multiply(4, 3), 12);
    });
  });

  describe("divide()", () => {
    it("should divide numbers correctly", () => {
      assert.equal(divide(10, 2), 5);
    });
    it("should throw error when dividing by zero", () => {
      assert.throws(() => divide(10, 0), "ZeroDivision");
    });
  });

  describe("isEven()", () => {
    it("should return true for even numbers", () => {
      assert.isTrue(isEven(4));
    });
    it("should return false for odd numbers", () => {
      assert.isFalse(isEven(5));
    });
    it("should throw error for non-numbers", () => {
      assert.throws(() => isEven("a"), "Input must be a number");
    });
  });
});
