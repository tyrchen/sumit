#!/usr/bin/env node

/**
 * Test script for OpenAI GPT-5-mini API integration
 * Usage: node test-api.js <api-key>
 */

async function testOpenAIAPI(apiKey) {
  console.log('🧪 Testing OpenAI GPT-5-mini API...\n');

  // Test 1: Basic API call matching specs/0002-gpt5.md
  console.log('Test 1: Basic API call with developer role');
  console.log('----------------------------------------');
  
  const basicTest = {
    model: 'gpt-5-mini',
    messages: [
      {
        role: 'developer',
        content: 'You are a helpful assistant.'
      },
      {
        role: 'user',
        content: 'Hello!'
      }
    ]
  };

  try {
    const response1 = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(basicTest),
    });

    if (!response1.ok) {
      const error = await response1.json();
      console.error('❌ Test 1 Failed:', error);
      return false;
    }

    const data1 = await response1.json();
    console.log('✅ Test 1 Passed!');
    console.log('Response:', data1.choices[0].message.content);
    console.log('Model returned:', data1.model);
    console.log('Token usage:', data1.usage);
    console.log();

  } catch (error) {
    console.error('❌ Test 1 Error:', error.message);
    return false;
  }

  // Test 2: Sumit-style content generation
  console.log('Test 2: Sumit-style content generation');
  console.log('----------------------------------------');

  const sumitTest = {
    model: 'gpt-5-mini',
    messages: [
      {
        role: 'developer',
        content: 'You are a helpful assistant that reads web page content and generates various types of content based on user-defined prompts. Always respond in a clear, structured format suitable for the requested content type.'
      },
      {
        role: 'user',
        content: `Please provide a concise summary of the following content. Focus on the key points and main ideas.

Page Content:
Title: Test Article
URL: https://example.com/test
Description: A test article for API validation

Content:
This is a test article about OpenAI's GPT-5 model. The model represents a significant advancement in AI capabilities, offering improved reasoning, faster response times, and better understanding of context. Key features include enhanced multilingual support, better code generation, and more accurate factual responses.

Images found: 0`
      }
    ]
  };

  try {
    const response2 = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(sumitTest),
    });

    if (!response2.ok) {
      const error = await response2.json();
      console.error('❌ Test 2 Failed:', error);
      return false;
    }

    const data2 = await response2.json();
    console.log('✅ Test 2 Passed!');
    console.log('Summary generated:', data2.choices[0].message.content);
    console.log('Token usage:', data2.usage);
    console.log();

  } catch (error) {
    console.error('❌ Test 2 Error:', error.message);
    return false;
  }

  // Test 3: Language-specific response (Chinese)
  console.log('Test 3: Chinese language response');
  console.log('----------------------------------------');

  const chineseTest = {
    model: 'gpt-5-mini',
    messages: [
      {
        role: 'developer',
        content: 'You are a helpful assistant that reads web page content and generates various types of content based on user-defined prompts. Always respond in a clear, structured format suitable for the requested content type. Please respond in Simplified Chinese (简体中文).'
      },
      {
        role: 'user',
        content: 'Generate a brief summary of: AI is transforming the technology landscape with new capabilities.'
      }
    ]
  };

  try {
    const response3 = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(chineseTest),
    });

    if (!response3.ok) {
      const error = await response3.json();
      console.error('❌ Test 3 Failed:', error);
      return false;
    }

    const data3 = await response3.json();
    console.log('✅ Test 3 Passed!');
    console.log('Chinese response:', data3.choices[0].message.content);
    console.log();

  } catch (error) {
    console.error('❌ Test 3 Error:', error.message);
    return false;
  }

  console.log('🎉 All tests completed successfully!');
  return true;
}

// Main execution
const apiKey = process.env.OPENAI_API_KEY || process.argv[2];

if (!apiKey) {
  console.error('❌ Error: Please provide an API key');
  console.log('Usage: OPENAI_API_KEY=sk-... node test-api.js');
  console.log('   or: node test-api.js <api-key>');
  process.exit(1);
}

console.log('Starting API tests with gpt-5-mini model...\n');

testOpenAIAPI(apiKey).then(success => {
  if (success) {
    console.log('\n✅ All API tests passed! The OpenAI integration is working correctly.');
    process.exit(0);
  } else {
    console.log('\n❌ Some tests failed. Please check the error messages above.');
    process.exit(1);
  }
}).catch(error => {
  console.error('\n❌ Unexpected error:', error);
  process.exit(1);
});