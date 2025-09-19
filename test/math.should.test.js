const chai = require("chai");
const should = chai.should();
const { add, subtract, multiply, divide, isEven } = require("../mylib");

describe("mylib.js (should style)", () => {
  before(() => console.log("➡️ Starting should tests..."));
  after(() => console.log("✅ Finished should tests."));

  describe("add()", () => {
    it("should add two numbers correctly", () => {
      add(2, 3).should.equal(5);
    });
    it("should throw an error if inputs are not numbers", () => {
      (() => add(2, "a")).should.throw("Inputs must be numbers");
    });
  });

  describe("subtract()", () => {
    it("should subtract numbers correctly", () => {
      subtract(5, 3).should.equal(2);
    });
  });

  describe("multiply()", () => {
    it("should multiply numbers correctly", () => {
      multiply(4, 3).should.equal(12);
    });
  });

  describe("divide()", () => {
    it("should divide numbers correctly", () => {
      divide(10, 2).should.equal(5);
    });
    it("should throw error when dividing by zero", () => {
      (() => divide(10, 0)).should.throw("ZeroDivision");
    });
  });

  describe("isEven()", () => {
    it("should return true for even numbers", () => {
      isEven(4).should.equal(true);
    });
    it("should return false for odd numbers", () => {
      isEven(5).should.equal(false);
    });
    it("should throw error for non-numbers", () => {
      (() => isEven("a")).should.throw("Input must be a number");
    });
  });
});
