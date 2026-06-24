import { test, expect } from '@playwright/test';


test('TC1. Retrieve all products', async ({ request }) => {
    // Send GET request to /products endpoint
    const response = await request.get('/products');

    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert response returns HTTP 200 OK
    expect(response.status()).toBe(200);

    // Extract product names from response for name-based assertions
    const names = responseBody.map(item => item.name);

    // Assert all expected product names are present in the response
    expect(names).toContain('Wireless Keyboard');
    expect(names).toContain('Mechanical Mouse');
    expect(names).toContain('USB-C Hub');
    expect(names).toContain('Desk Lamp');
    expect(names).toContain('Standing Desk');
    expect(names).toContain('Old Headphones');
})

test('TC2. Retrieve a single product by ID', async ({ request }) => {
    // Send GET request to /products/{id} endpoint
    const response = await request.get('/products/1');
    
    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert HTTP 200 OK status is returned
    expect(response.status()).toBe(200);

    // Assert the correct ID is returned 
    expect(responseBody.id).toBe(1);
})

test('TC3. Retrieve a product that does not exist', async ({ request }) => {
    // Send GET request to /products/{id} endpoint
    const response = await request.get('/products/100');
 
    // Log response status
    console.log(response.status());

    // Assert HTTP 404 Not Found status is returned
    expect(response.status()).toBe(404);
})

test('TC4. Add a new product', async ({ request }) => {
    // Send POST request to /products endpoint with new product data
    const response = await request.post('/products', {
        data: {
            name: 'Playwright API Testing',
            category: 'books',
            price: 80.00,
            stock: 100,
            rating: 5.0,
            active: true
        }
    });

    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert HTTP 201 Created status is returned
    expect(response.status()).toBe(201);

    // Assert response body contains the newly created product details
    expect(responseBody).toMatchObject({
        name: 'Playwright API Testing',
        category: 'books',
        price: 80.00,
        stock: 100,
        rating: 5.0,
        active: true  
    });
})

test('TC5. Update all details of an existing product', async ({ request }) => {
    // Send PUT request to /products/{id} endpoint
    const response = await request.put('/products/1', {
        data: {
            name: 'Extension cord',
            category: 'electrical',
            price: 45.00,
            stock: 50,
            rating: 4.1,
            active: false
        }
    });

    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert HTTP 200 OK status is returned
    expect(response.status()).toBe(200);

    // Assert response body contains the newly created product details
    expect(responseBody).toMatchObject({
        name: 'Extension cord',
        category: 'electrical',
        price: 45.00,
        stock: 50,
        rating: 4.1,
        active: false 
    });
})

test('TC6. Update only the stock of a product', async ({ request }) => {
    // Send PATCH request to /products/{id} endpoint
    const response = await request.patch('/products/1', {
        data: { "stock": 25 }
    });

    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert HTTP 200 OK status is returned
    expect(response.status()).toBe(200);

    // Assert the correct product name is returned for ID 1
    expect(responseBody.stock).toBe(25);
})

test('TC7. Remove a product', async ({ request }) => {
    // Send DELETE request to /products/{id} endpoint
    const response = await request.delete('/products/6');

    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert HTTP 200 OK status is returned
    expect(response.status()).toBe(200);
})

test('TC8. Retrieve products filtered by category', async ({ request }) => {
    // Send GET request to /products endpoint
    const response = await request.get('/products', {
        params: { category: 'electronics' }
    });

    // Log response body and status
    const responseBody = await response.json();
    console.log(responseBody);
    console.log(response.status());

    // Assert response returns HTTP 200 OK
    expect(response.status()).toBe(200);

    // Assert all returned products belong to the electronics category
    responseBody.forEach(item => {
        expect(item.category).toBe('electronics');
    });
})
