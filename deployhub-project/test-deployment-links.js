#!/usr/bin/env node

/**
 * DeployHub Deployment Links Test
 * Tests the deployment link generation and access functionality
 */

const http = require('http');

const SERVER_URL = 'http://localhost:4000';

console.log('🔗 DeployHub Deployment Links Test');
console.log('==================================\n');

async function testEndpoint(url, method = 'GET', body = null) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 4000,
      path: url,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          console.log(`✅ ${method} ${url}: ${res.statusCode}`);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          console.log(`✅ ${method} ${url}: ${res.statusCode} (${data})`);
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (err) => {
      console.log(`❌ ${method} ${url}: ${err.message}`);
      resolve({ status: 0, error: err.message });
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('Testing deployment link functionality...\n');
  
  // Test 1: Generate a deployment link
  console.log('1. Testing link generation...');
  const linkData = {
    repoUrl: 'https://github.com/facebook/react',
    branch: 'main',
    buildCommand: 'npm install',
    startCommand: 'npm start',
    env: { NODE_ENV: 'production' }
  };
  
  const linkResult = await testEndpoint('/api/generate-link', 'POST', linkData);
  
  if (linkResult.status === 200) {
    console.log(`   Generated link: ${linkResult.data.deploymentUrl}`);
    console.log(`   Link ID: ${linkResult.data.linkId}`);
    
    // Test 2: Access the deployment link
    console.log('\n2. Testing link access...');
    const linkId = linkResult.data.linkId;
    const accessResult = await testEndpoint(`/api/deploy/${linkId}`);
    
    if (accessResult.status === 200) {
      console.log('   ✅ Link accessible');
      console.log(`   Repository: ${accessResult.data.config.repoUrl}`);
      console.log(`   Branch: ${accessResult.data.config.branch}`);
      console.log(`   Agents available: ${accessResult.data.agents.length}`);
    } else {
      console.log('   ❌ Link not accessible');
    }
  } else {
    console.log('   ❌ Failed to generate link');
  }
  
  // Test 3: Test invalid link
  console.log('\n3. Testing invalid link...');
  const invalidResult = await testEndpoint('/api/deploy/invalid-link-id');
  if (invalidResult.status === 404) {
    console.log('   ✅ Invalid link properly rejected');
  } else {
    console.log('   ❌ Invalid link not properly handled');
  }
  
  console.log('\n📊 Deployment Links Test Complete!');
  console.log('\n🌐 To test the full functionality:');
  console.log('1. Start the application: npm run dev');
  console.log('2. Go to http://localhost:5173');
  console.log('3. Enter a GitHub repository URL');
  console.log('4. Click "🔗 Generate Link"');
  console.log('5. Copy and share the generated link!');
}

// Run tests
runTests().catch(console.error);
