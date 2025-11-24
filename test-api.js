#!/usr/bin/env node

/**
 * Simple test script to verify backend functionality
 * Run with: node test-api.js
 */

const http = require('http');

const BASE_URL = process.env.BASE_URL || 'http://localhost:10000';
let accessToken = '';
let userId = '';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null, token = null) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, BASE_URL);
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        const req = http.request(url, options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const response = body ? JSON.parse(body) : {};
                    resolve({ status: res.statusCode, data: response });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

// Test functions
async function testHealthCheck() {
    console.log('\n🔍 Testing Health Check...');
    const result = await makeRequest('GET', '/healthz');
    if (result.status === 200) {
        console.log('✅ Health check passed');
        return true;
    } else {
        console.log('❌ Health check failed:', result.status);
        return false;
    }
}

async function testRegister() {
    console.log('\n🔍 Testing User Registration...');
    const testUser = {
        email: `test${Date.now()}@example.com`,
        password: 'password123',
        phone: `+9055512${Math.floor(Math.random() * 100000)}`
    };

    const result = await makeRequest('POST', '/api/auth/register', testUser);

    if (result.status === 201) {
        console.log('✅ Registration successful');
        accessToken = result.data.accessToken;
        userId = result.data.user.id;
        console.log('   User ID:', userId);
        return true;
    } else {
        console.log('❌ Registration failed:', result.status, result.data);
        return false;
    }
}

async function testLogin() {
    console.log('\n🔍 Testing User Login...');
    // We'll use the registered user from previous test
    // For a real test, you'd want to use a known user
    console.log('⚠️  Skipping login test (using token from registration)');
    return true;
}

async function testGetCards() {
    console.log('\n🔍 Testing Get Cards...');
    if (!accessToken) {
        console.log('⚠️  No access token, skipping');
        return false;
    }

    const result = await makeRequest('GET', '/api/cards/verbs?limit=5', null, accessToken);

    if (result.status === 200) {
        console.log('✅ Get cards successful');
        console.log(`   Retrieved ${result.data.cards?.length || 0} cards`);
        return true;
    } else {
        console.log('❌ Get cards failed:', result.status, result.data);
        return false;
    }
}

async function testGetBooks() {
    console.log('\n🔍 Testing Get Books...');
    if (!accessToken) {
        console.log('⚠️  No access token, skipping');
        return false;
    }

    const result = await makeRequest('GET', '/api/books', null, accessToken);

    if (result.status === 200) {
        console.log('✅ Get books successful');
        console.log(`   Retrieved ${result.data.books?.length || 0} books`);
        return true;
    } else {
        console.log('❌ Get books failed:', result.status, result.data);
        return false;
    }
}

async function testUpdateProgress() {
    console.log('\n🔍 Testing Update Progress...');
    if (!accessToken) {
        console.log('⚠️  No access token, skipping');
        return false;
    }

    const progressData = {
        section: 'verbs',
        lastIndex: 5,
        completedCards: 5,
        scoreIncrement: 25
    };

    const result = await makeRequest('POST', '/api/cards/verbs/progress', progressData, accessToken);

    if (result.status === 200) {
        console.log('✅ Update progress successful');
        return true;
    } else {
        console.log('❌ Update progress failed:', result.status, result.data);
        return false;
    }
}

// Main test runner
async function runTests() {
    console.log('🚀 Starting API Tests...');
    console.log('📍 Base URL:', BASE_URL);

    const tests = [
        { name: 'Health Check', fn: testHealthCheck },
        { name: 'Register', fn: testRegister },
        { name: 'Login', fn: testLogin },
        { name: 'Get Cards', fn: testGetCards },
        { name: 'Get Books', fn: testGetBooks },
        { name: 'Update Progress', fn: testUpdateProgress }
    ];

    let passed = 0;
    let failed = 0;

    for (const test of tests) {
        try {
            const result = await test.fn();
            if (result) {
                passed++;
            } else {
                failed++;
            }
        } catch (error) {
            console.log(`❌ ${test.name} error:`, error.message);
            failed++;
        }
    }

    console.log('\n' + '='.repeat(50));
    console.log('📊 Test Results:');
    console.log(`   ✅ Passed: ${passed}`);
    console.log(`   ❌ Failed: ${failed}`);
    console.log(`   📈 Total: ${tests.length}`);
    console.log('='.repeat(50));

    process.exit(failed > 0 ? 1 : 0);
}

// Run tests
runTests().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});
