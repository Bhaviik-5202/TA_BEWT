const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

function requestApp(app, method, path, body = null) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      const payload = body ? JSON.stringify(body) : null;
      const req = http.request(
        {
          hostname: "127.0.0.1",
          port,
          path,
          method,
          headers: payload
            ? {
                "Content-Type": "application/json",
                "Content-Length": Buffer.byteLength(payload),
              }
            : {},
        },
        (res) => {
          let data = "";
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () => {
            server.close();
            let parsed = data;
            try {
              parsed = JSON.parse(data);
            } catch {
              // plain text response
            }
            resolve({ status: res.statusCode, body: parsed });
          });
        }
      );
      req.on("error", (err) => {
        server.close();
        reject(err);
      });
      if (payload) req.write(payload);
      req.end();
    });
  });
}

test("P1: HTTP methods route handlers", async () => {
  const app = require("./P1");
  const getRes = await requestApp(app, "GET", "/users");
  assert.equal(getRes.status, 200);
  assert.equal(getRes.body.method, "GET");

  const postRes = await requestApp(app, "POST", "/users", { name: "Aarav" });
  assert.equal(postRes.status, 201);
  assert.equal(postRes.body.data.name, "Aarav");

  const putRes = await requestApp(app, "PUT", "/users/1", { name: "Updated" });
  assert.equal(putRes.body.method, "PUT");

  const patchRes = await requestApp(app, "PATCH", "/users/1", { role: "TA" });
  assert.equal(patchRes.body.method, "PATCH");

  const delRes = await requestApp(app, "DELETE", "/users/1");
  assert.equal(delRes.body.method, "DELETE");
});

test("P2: Single route parameters", async () => {
  const app = require("./P2");
  const res = await requestApp(app, "GET", "/student/42");
  assert.equal(res.status, 200);
  assert.equal(res.body.params.id, "42");
});

test("P3: Multiple route parameters", async () => {
  const app = require("./P3");
  const res = await requestApp(app, "GET", "/users/10/orders/99");
  assert.equal(res.status, 200);
  assert.equal(res.body.userId, "10");
  assert.equal(res.body.orderId, "99");
});

test("P4: Query parameters", async () => {
  const app = require("./P4");
  const res = await requestApp(app, "GET", "/search?keyword=node&category=api");
  assert.equal(res.status, 200);
  assert.equal(res.body.keyword, "node");
  assert.equal(res.body.category, "api");
});

test("P5: Odd numbers till route parameter", async () => {
  const app = require("./P5");
  const res = await requestApp(app, "GET", "/odd/10");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body.oddNumbers, [1, 3, 5, 7, 9]);
});

test("P6: Odd numbers between two route parameters", async () => {
  const app = require("./P6");
  const res = await requestApp(app, "GET", "/odd/5/12");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body.oddNumbers, [5, 7, 9, 11]);
});

test("P7: Pagination using query parameters", async () => {
  const app = require("./P7");
  const res = await requestApp(app, "GET", "/items?page=2&limit=5");
  assert.equal(res.status, 200);
  assert.equal(res.body.page, 2);
  assert.equal(res.body.totalPages, 5);
  assert.equal(res.body.data.length, 5);
  assert.equal(res.body.data[0].id, 6);
});

test("P8: Product filtering using route and query parameters", async () => {
  const app = require("./P8");
  const res = await requestApp(
    app,
    "GET",
    "/products/electronics?minPrice=500&maxPrice=2500&inStock=true&sort=desc"
  );
  assert.equal(res.status, 200);
  assert.equal(res.body.count, 2);
  assert.equal(res.body.products[0].name, "Mechanical Keyboard");
});
