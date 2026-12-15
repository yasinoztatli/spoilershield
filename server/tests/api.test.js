const { test, before, after } = require("node:test");
const assert = require("node:assert");

process.env.DB_FILE = ":memory:";
const app = require("../index");

let server;
let baseUrl;

let token;
let otherToken;
let mediaId;
let postId;

before(async () => {
  // port 0 lets the os pick any free port
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://localhost:${server.address().port}/api`;
});

after(() => {
  server.close();
});

async function request(method, path, body, authToken) {
  const headers = { "Content-Type": "application/json" };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const res = await fetch(baseUrl + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  return { status: res.status, body: await res.json() };
}

test("register returns a token", async () => {
  const res = await request("POST", "/auth/register", {
    username: "tester",
    email: "tester@example.com",
    password: "secret123",
  });
  assert.strictEqual(res.status, 201);
  assert.ok(res.body.token);
  token = res.body.token;

  const other = await request("POST", "/auth/register", {
    username: "other",
    email: "other@example.com",
    password: "secret123",
  });
  otherToken = other.body.token;
});

test("register with a taken username fails", async () => {
  const res = await request("POST", "/auth/register", {
    username: "tester",
    email: "new@example.com",
    password: "secret123",
  });
  assert.strictEqual(res.status, 409);
});

test("login with a wrong password fails", async () => {
  const res = await request("POST", "/auth/login", {
    username: "tester",
    password: "wrongpass",
  });
  assert.strictEqual(res.status, 401);
});

test("adding a title needs a token", async () => {
  const res = await request("POST", "/media", {
    title: "Test Show",
    media_type: "TV Series",
    total_units: 10,
  });
  assert.strictEqual(res.status, 401);
});

test("logged in user can add a title", async () => {
  const res = await request(
    "POST",
    "/media",
    { title: "Test Show", media_type: "TV Series", total_units: 10 },
    token
  );
  assert.strictEqual(res.status, 201);
  mediaId = res.body.id;
});

test("progress can't be more than the total episodes", async () => {
  const res = await request(
    "POST",
    "/posts",
    { media_id: mediaId, progress_unit: 11, heading: "Too far", content: "..." },
    token
  );
  assert.strictEqual(res.status, 400);
});

test("logged in user can post a theory", async () => {
  const res = await request(
    "POST",
    "/posts",
    { media_id: mediaId, progress_unit: 4, heading: "My theory", content: "Something happens" },
    token
  );
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.username, "tester");
  postId = res.body.id;

  const list = await request("GET", `/posts?media_id=${mediaId}`);
  assert.strictEqual(list.body.length, 1);
});

test("other users can't delete the theory", async () => {
  const res = await request("DELETE", `/posts/${postId}`, null, otherToken);
  assert.strictEqual(res.status, 403);
});

test("owner can delete the theory", async () => {
  const res = await request("DELETE", `/posts/${postId}`, null, token);
  assert.strictEqual(res.status, 200);

  const list = await request("GET", `/posts?media_id=${mediaId}`);
  assert.strictEqual(list.body.length, 0);
});
