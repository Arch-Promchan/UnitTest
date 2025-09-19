const { expect } = require("chai");
const { add, subtract, multiply, divide, isEven } = require("../mylib");

describe("mylib.js (expect style)", () => {
  before(() => console.log("➡️ Starting expect tests..."));
  after(() => console.log("✅ Finished expect tests."));

  describe("add()", () => {
    it("should add two numbers correctly", () => {
      expect(add(2, 3)).to.equal(5);
    });
    it("should throw an error if inputs are not numbers", () => {
      expect(() => add(2, "a")).to.throw("Inputs must be numbers");
    });
  });

  describe("subtract()", () => {
    it("should subtract numbers correctly", () => {
      expect(subtract(5, 3)).to.equal(2);
    });
  });

  describe("multiply()", () => {
    it("should multiply numbers correctly", () => {
      expect(multiply(4, 3)).to.equal(12);
    });
  });

  describe("divide()", () => {
    it("should divide numbers correctly", () => {
      expect(divide(10, 2)).to.equal(5);
    });
    it("should throw error when dividing by zero", () => {
      expect(() => divide(10, 0)).to.throw("ZeroDivision");
    });
  });

  describe("isEven()", () => {
    it("should return true for even numbers", () => {
      expect(isEven(4)).to.be.true;
    });
    it("should return false for odd numbers", () => {
      expect(isEven(5)).to.be.false;
    });
    it("should throw error for non-numbers", () => {
      expect(() => isEven("a")).to.throw("Input must be a number");
    });
  });
});
