#!/usr/bin/env node

/**
 * DeployHub Test Script
 * Tests the basic functionality of the DeployHub platform
 */

const http = require('http');

const SERVER_URL = 'http://localhost:4000';
const WEB_URL = 'http://localhost:5173';

console.log('🧪 DeployHub Test Suite');
console.log('========================\n');

async function testEndpoint(url, description) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      console.log(`✅ ${description}: ${res.statusCode}`);
      resolve(true);
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${description}: ${err.message}`);
      resolve(false);
    });
    
    req.setTimeout(5000, () => {
      console.log(`⏰ ${description}: Timeout`);
      req.destroy();
      resolve(false);
    });
  });
}

async function runTests() {
  console.log('Testing server endpoints...\n');
  
  const tests = [
    { url: `${SERVER_URL}/`, description: 'Server health check' },
    { url: `${SERVER_URL}/health`, description: 'Health endpoint' },
    { url: `${SERVER_URL}/api/status`, description: 'Status API' },
    { url: `${SERVER_URL}/api/agents`, description: 'Agents API' },
    { url: `${WEB_URL}/`, description: 'Web client' }
  ];
  
  let passed = 0;
  let total = tests.length;
  
  for (const test of tests) {
    const result = await testEndpoint(test.url, test.description);
    if (result) passed++;
  }
  
  console.log(`\n📊 Test Results: ${passed}/${total} tests passed`);
  
  if (passed === total) {
    console.log('🎉 All tests passed! DeployHub is ready to use.');
    console.log(`\n🌐 Access the dashboard at: ${WEB_URL}`);
    console.log(`🔧 Server API at: ${SERVER_URL}`);
  } else {
    console.log('⚠️  Some tests failed. Please check the services are running.');
    console.log('\nTo start all services: npm run dev');
  }
}

// Run tests
runTests().catch(console.error);
