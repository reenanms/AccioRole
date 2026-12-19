import { describe, expect, inject, test } from "vitest";

const baseURL = inject("baseURL");

describe("production server", () => {
  test("home page returns 200 and shows the construction notice", async () => {
    const response = await fetch(`${baseURL}/`);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Under construction");
  });

  test("unknown address returns 404", async () => {
    const response = await fetch(`${baseURL}/this-page-does-not-exist`);

    expect(response.status).toBe(404);
  });
});
