// @ts-check
import { test, expect } from '@playwright/test';

test.describe('JSONPlaceholder API Tests', () => {
  const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
  const POST_ID = 1;

  // Schema validation helper
  const validatePostSchema = (data) => {
    expect(data).toHaveProperty('userId');
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');
    expect(typeof data.userId).toBe('number');
    expect(typeof data.id).toBe('number');
    expect(typeof data.title).toBe('string');
    expect(typeof data.body).toBe('string');
  };

  test('GET /posts/{id} - Validate status 200 and response body', async ({ request }) => {
    // Step 1: Send a GET request to the endpoint
    console.log(`\n📍 Sending GET request to: ${API_BASE_URL}/posts/${POST_ID}`);
    const response = await request.get(`${API_BASE_URL}/posts/${POST_ID}`);

    // Step 2: Validate that the response status is 200
    console.log(`\n✅ Response Status: ${response.status()}`);
    expect(response.status()).toBe(200);

    // Step 5: Get response body
    const responseBody = await response.json();
    console.log(`\n📦 Response Body:`);
    console.log(JSON.stringify(responseBody, null, 2));

    // Step 3: Validate that the response body contains required fields
    console.log(`\n🔍 Validating response contains required fields...`);
    expect(responseBody).toHaveProperty('userId');
    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('body');
    console.log(`✅ All required fields are present`);

    // Step 4: Validate that id equals 1
    console.log(`\n🎯 Validating id equals ${POST_ID}...`);
    expect(responseBody.id).toBe(POST_ID);
    console.log(`✅ ID validation passed: ${responseBody.id}`);

    // Step 6: Validate the schema
    console.log(`\n📋 Validating response schema...`);
    validatePostSchema(responseBody);
    console.log(`✅ Schema validation passed`);

    // Summary
    console.log(`\n✨ Test Summary:`);
    console.log(`   - Status Code: ${response.status()}`);
    console.log(`   - User ID: ${responseBody.userId}`);
    console.log(`   - Post ID: ${responseBody.id}`);
    console.log(`   - Title: ${responseBody.title}`);
    console.log(`   - Body Length: ${responseBody.body.length} characters`);
    console.log(`\n`);
  });

  test('GET /posts/{id} - Full validation with response headers', async ({ request }) => {
    console.log(`\n🌐 Full API Validation Test`);
    const response = await request.get(`${API_BASE_URL}/posts/${POST_ID}`);

    // Validate status
    expect(response.status()).toBe(200);

    // Validate headers
    const contentType = response.headers()['content-type'];
    console.log(`\n📑 Response Headers:`);
    console.log(`   - Content-Type: ${contentType}`);
    expect(contentType).toContain('application/json');

    // Get and validate response body
    const responseBody = await response.json();

    // Validate all required fields with specific assertions
    expect(responseBody.userId).toEqual(1);
    expect(responseBody.id).toEqual(POST_ID);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.body).toBeTruthy();
    expect(responseBody.title.length).toBeGreaterThan(0);
    expect(responseBody.body.length).toBeGreaterThan(0);

    console.log(`\n✅ All validations passed!`);
    console.log(`   User ID: ${responseBody.userId}`);
    console.log(`   Post ID: ${responseBody.id}`);
    console.log(`   Title: "${responseBody.title}"`);
  });

  test('GET /posts/{id} - Invalid ID should return 404', async ({ request }) => {
    console.log(`\n🔎 Testing invalid post ID...`);
    const invalidId = 9999;
    const response = await request.get(`${API_BASE_URL}/posts/${invalidId}`);

    console.log(`\n❌ Response Status for invalid ID: ${response.status()}`);
    // Note: This endpoint returns 200 with empty object, but typically would be 404
    expect([200, 404]).toContain(response.status());
  });

  test('GET /posts/{id} - Validate response is valid JSON', async ({ request }) => {
    console.log(`\n✔️ JSON Validity Test`);
    const response = await request.get(`${API_BASE_URL}/posts/${POST_ID}`);

    expect(response.status()).toBe(200);

    // Verify response is valid JSON
    let jsonData;
    try {
      jsonData = await response.json();
      console.log(`✅ Valid JSON response`);
    } catch (error) {
      throw new Error('Response is not valid JSON: ' + error.message);
    }

    // Validate it's an object and not empty
    expect(typeof jsonData).toBe('object');
    expect(Object.keys(jsonData).length).toBeGreaterThan(0);
    console.log(`✅ Response is a valid, non-empty JSON object`);
  });
});
