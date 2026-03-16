import { JSDOM } from "jsdom";
import fs from "fs";

//Read the HTML file
const html = fs.readFileSync("./frontend/index.html", "utf8");

describe("Recipe Recommender UI", () => {

  let document;

  beforeEach(() => {
    //Create fake DOM to test HTML
    const dom = new JSDOM(html);
    document = dom.window.document;
  });

  test("ingredients input exists", () => {
    const input = document.querySelector("#ingredients");
    expect(input).not.toBeNull();
  });

  test("diet dropdown exists", () => {
    const dropdown = document.querySelector("#diet");
    expect(dropdown).not.toBeNull();
  });

  test("search button exists", () => {
    const button = document.querySelector("#searchBtn");
    expect(button).not.toBeNull();
  });
});