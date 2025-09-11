#!/bin/bash

# Test script for OpenAI GPT-5-mini API using curl
# Usage: OPENAI_API_KEY=sk-... ./test-curl.sh
#    or: ./test-curl.sh <api-key>

# Use environment variable if set, otherwise use first argument
if [ -n "$OPENAI_API_KEY" ]; then
    echo "Using API key from environment variable"
elif [ -n "$1" ]; then
    OPENAI_API_KEY=$1
    echo "Using API key from command line argument"
else
    echo "Error: No API key provided"
    echo "Usage: OPENAI_API_KEY=sk-... ./test-curl.sh"
    echo "   or: ./test-curl.sh <api-key>"
    exit 1
fi

echo "Testing OpenAI GPT-5-mini API with curl..."
echo "=========================================="
echo

echo "Test 1: Basic test matching specs/0002-gpt5.md"
echo "------------------------------------------------"

curl -s https://api.openai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{
    "model": "gpt-5-mini",
    "messages": [
      {
        "role": "developer",
        "content": "You are a helpful assistant."
      },
      {
        "role": "user",
        "content": "Hello!"
      }
    ]
  }' | python3 -m json.tool

echo
echo
echo "Test 2: Sumit-style content generation"
echo "---------------------------------------"

curl -s https://api.openai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{
    "model": "gpt-5-mini",
    "messages": [
      {
        "role": "developer",
        "content": "You are a helpful assistant that reads web page content and generates various types of content based on user-defined prompts. Always respond in a clear, structured format suitable for the requested content type."
      },
      {
        "role": "user",
        "content": "Please provide a concise summary of the following content. Focus on the key points and main ideas.\n\nPage Content:\nTitle: Test Article\nURL: https://example.com/test\n\nContent:\nThis is a test article about AI advancements. The technology is rapidly evolving with new capabilities emerging daily.\n\nImages found: 0"
      }
    ]
  }' | python3 -m json.tool

echo
echo "Tests completed!"