#!/usr/bin/env node

/**
 * Clear Authentication Data Script
 * This script helps clear any stored authentication data
 */

console.log('🧹 DeployHub Authentication Cleaner');
console.log('==================================\n');

console.log('To clear authentication data:');
console.log('1. Open your browser\'s Developer Tools (F12)');
console.log('2. Go to the Console tab');
console.log('3. Run this command:');
console.log('');
console.log('localStorage.clear();');
console.log('');
console.log('4. Refresh the page');
console.log('');
console.log('Alternatively, you can manually clear:');
console.log('- localStorage.removeItem("token")');
console.log('- localStorage.removeItem("user")');
console.log('');
console.log('This will force you to log in again with fresh credentials.');
