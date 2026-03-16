import request from "supertest";
import { app } from "../netlify/functions/api.js";

//Test API routes
describe("Recipe Recommender API", () => {

  test("should return error if ingredients are missing", async () => {

    const response = await request(app).get("/api/recipes");

    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe("Ingredients are required");

  });
});