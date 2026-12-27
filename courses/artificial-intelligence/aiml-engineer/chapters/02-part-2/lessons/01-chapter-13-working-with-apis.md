---
lesson_id: AIML-ENGINEER-CH02-L01
title: "Working with APIs"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 36
order: 1
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-13-working-with-apis"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Working with APIs

### Learning Objectives

By the end of this chapter you will be able to:

- Understand REST API architecture and HTTP fundamentals

- Make HTTP requests confidently using Python's requests library

- Implement authentication patterns: API keys, OAuth, bearer tokens

- Parse and handle JSON API responses robustly

- Implement rate limiting and retry logic for production API clients

- Build a clean, reusable API client class

- Work with OpenAI and HuggingFace APIs as practical examples

### Introduction

Modern AI engineering is API-driven. You call OpenAI's API to access GPT models. You call HuggingFace's Inference API to run hosted models. You call vector database APIs to store and search embeddings. You call your own model's API once it's deployed. Nearly every GenAI application is fundamentally a system of API calls orchestrated together.

Understanding APIs deeply — not just calling requests.get() but understanding status codes, authentication, retries, rate limits, and error handling — is what separates a fragile prototype from a production system. A RAG application that crashes the first time OpenAI returns a 429 rate limit error is not production-ready. This chapter builds that production-grade understanding.

### What is an API and REST Architecture

### Core Concepts

```py
CLIENT (your Python code)              SERVER (e.g., api.openai.com)
        │                                        │
        │──────── HTTP Request ─────────────────▶│
        │  Method: POST                          │
        │  URL: /v1/chat/completions             │
        │  Headers: {Authorization: Bearer ...}  │
        │  Body: {"model": "gpt-4o", ...}        │
        │                                        │
        │◀─────── HTTP Response ─────────────────│
        │  Status: 200 OK                        │
        │  Body: {"choices": [...]}               │
        │                                        │
```

API (Application Programming Interface): a contract that allows two systems to communicate — typically over HTTP for web APIs.

REST (Representational State Transfer): an architectural style for APIs built on HTTP, using standard methods to operate on "resources" identified by URLs.

### HTTP Methods

```py
"""
GET     — Retrieve data (should not modify server state)
POST    — Create new data / submit data for processing
PUT     — Replace an existing resource entirely
PATCH   — Partially update an existing resource
DELETE  — Remove a resource

Examples in an ML context:
GET    /v1/models                    → List available models
POST   /v1/chat/completions          → Generate a completion
POST   /v1/embeddings                → Generate embeddings
GET    /v1/fine_tuning/jobs/{id}     → Check fine-tuning job status
DELETE /v1/files/{file_id}           → Delete an uploaded file
"""
```

### HTTP Status Codes

"""
1xx — Informational (rarely seen directly)

2xx — Success
  200 OK              — Request succeeded
  201 Created         — Resource created successfully
  202 Accepted        — Request accepted for async processing
  204 No Content      — Success, but no response body

3xx — Redirection
  301 Moved Permanently
  304 Not Modified    — Cached version is still valid

4xx — Client Errors (YOUR request was wrong)
  400 Bad Request           — Malformed request
  401 Unauthorized          — Missing/invalid authentication
  403 Forbidden             — Authenticated but not allowed
  404 Not Found             — Resource doesn't exist
  409 Conflict               — Request conflicts with current state
  422 Unprocessable Entity  — Validation failed
  429 Too Many Requests    — Rate limit exceeded

5xx — Server Errors (THEIR system failed)
  500 Internal Server Error
  502 Bad Gateway
  503 Service Unavailable   — Server temporarily overloaded
  504 Gateway Timeout
"""

# Why this matters for ML engineers:
# 429 → implement exponential backoff and retry
# 401/403 → check API key configuration, don't retry blindly
# 500/503 → transient, safe to retry with backoff
# 400/422 → your request is malformed, retrying won't help — fix the request

### Making HTTP Requests with the requests Library

### Basic Requests

```py
import requests
import json

# GET request — retrieving data
response = requests.get("https://api.github.com/users/torvalds")
print(f"Status code: {response.status_code}")
print(f"Headers: {dict(response.headers)['content-type']}")

# Parse JSON response
data = response.json()
print(f"Name: {data['name']}")
print(f"Public repos: {data['public_repos']}")

# Raw text/content
print(response.text[:200])      # Raw text
print(response.content[:50])    # Raw bytes


# GET with query parameters
params = {"q": "machine learning", "sort": "stars", "order": "desc"}
response = requests.get("https://api.github.com/search/repositories",
                        params=params)
results = response.json()
print(f"Total results: {results['total_count']}")
for repo in results["items"][:3]:
    print(f"  {repo['full_name']}: ⭐{repo['stargazers_count']}")


# POST request — sending data
payload = {
    "title": "Test Issue",
    "body": "This is a test issue created via API"
}
headers = {"Content-Type": "application/json"}

# response = requests.post(
#     "https://api.example.com/issues",
#     json=payload,        # requests automatically serializes to JSON
#     headers=headers
# )


# Common request parameters
response = requests.get(
    "https://api.github.com/users/torvalds",
    timeout=10,                    # Always set a timeout!
    headers={"User-Agent": "ML-Course-Bot/1.0"},
    verify=True                    # SSL certificate verification (keep True)
)
```

### Handling Responses Properly

```py
def safe_api_call(url: str, **kwargs) -> dict:
    """
    Production pattern: always check status before parsing.
    """
    try:
        response = requests.get(url, timeout=10, **kwargs)
        
        # raise_for_status() raises an exception for 4xx/5xx responses
        response.raise_for_status()
        
        return response.json()
    
    except requests.exceptions.HTTPError as e:
        print(f"HTTP error: {e.response.status_code} — {e.response.text[:200]}")
        raise
    
    except requests.exceptions.ConnectionError:
        print(f"Connection failed — check network or URL: {url}")
        raise
    
    except requests.exceptions.Timeout:
        print(f"Request timed out after 10s: {url}")
        raise
    
    except requests.exceptions.JSONDecodeError:
        print(f"Response was not valid JSON: {response.text[:200]}")
        raise
    
    except requests.exceptions.RequestException as e:
        print(f"Request failed: {e}")
        raise


# Inspecting a response in detail
response = requests.get("https://api.github.com/users/torvalds")

print(f"Status: {response.status_code}")
print(f"OK: {response.ok}")                    # True for 2xx status codes
print(f"URL: {response.url}")
print(f"Elapsed: {response.elapsed.total_seconds():.3f}s")
print(f"Encoding: {response.encoding}")

# Rate limit headers (very common pattern across APIs)
rate_limit_headers = {k: v for k, v in response.headers.items()
                       if "rate" in k.lower() or "limit" in k.lower()}
print(f"Rate limit info: {rate_limit_headers}")
```

### Authentication Patterns

### API Keys

```py
import os

# Pattern 1: API key in header (most common)
api_key = os.environ.get("API_KEY", "demo_key")

headers = {
    "Authorization": f"Bearer {api_key}",      # Most common format
    # OR
    "X-API-Key": api_key,                       # Some APIs use custom headers
}

# response = requests.get(url, headers=headers)


# Pattern 2: API key as query parameter (less secure, but common in older APIs)
params = {"api_key": api_key}
# response = requests.get(url, params=params)


# NEVER hardcode API keys in source code
# WRONG
# api_key = "sk-abc123xyz456..."   # Visible in git history forever!

# CORRECT — environment variables
api_key = os.environ.get("OPENAI_API_KEY")
if not api_key:
    raise ValueError(
        "OPENAI_API_KEY environment variable not set. "
        "Set it with: export OPENAI_API_KEY='your-key-here'"
    )

# CORRECT — .env files with python-dotenv (for local development)
# pip install python-dotenv
from dotenv import load_dotenv
load_dotenv()   # Loads variables from a .env file into os.environ
api_key = os.environ.get("OPENAI_API_KEY")

# .env file content (NEVER commit this file — add to .gitignore):
# OPENAI_API_KEY=sk-abc123...
# ANTHROPIC_API_KEY=sk-ant-...
```

### OAuth 2.0 Flow (Conceptual Overview)

```py
"""
OAuth 2.0 is used when an application needs to act on behalf of a user
(e.g., "Sign in with Google", accessing a user's Google Drive files).

Simplified Authorization Code Flow:

1. User clicks "Login with Provider" in your app
2. Your app redirects user to provider's authorization URL
3. User logs in and grants permission on the provider's site
4. Provider redirects back to your app with an authorization CODE
5. Your app exchanges the CODE for an ACCESS TOKEN (server-to-server)
6. Your app uses the ACCESS TOKEN in API requests
7. Access tokens expire — use REFRESH TOKEN to get a new one
"""

import requests

def exchange_code_for_token(auth_code: str,
                             client_id: str,
                             client_secret: str,
                             redirect_uri: str,
                             token_url: str) -> dict:
    """Step 5: Exchange authorization code for access token"""
    response = requests.post(token_url, data={
        "grant_type": "authorization_code",
        "code": auth_code,
        "client_id": client_id,
        "client_secret": client_secret,
        "redirect_uri": redirect_uri
    })
    response.raise_for_status()
    return response.json()   # Contains access_token, refresh_token, expires_in


def refresh_access_token(refresh_token: str,
                         client_id: str,
                         client_secret: str,
                         token_url: str) -> dict:
    """Step 7: Get a new access token using the refresh token"""
    response = requests.post(token_url, data={
        "grant_type": "refresh_token",
        "refresh_token": refresh_token,
        "client_id": client_id,
        "client_secret": client_secret
    })
    response.raise_for_status()
    return response.json()


class OAuthSession:
    """Manages an OAuth token lifecycle automatically"""
    
    def __init__(self, client_id: str, client_secret: str, token_url: str):
        self.client_id = client_id
        self.client_secret = client_secret
        self.token_url = token_url
        self.access_token = None
        self.refresh_token = None
        self.expires_at = 0
    
    def authenticate(self, auth_code: str, redirect_uri: str) -> None:
        token_data = exchange_code_for_token(
            auth_code, self.client_id, self.client_secret,
            redirect_uri, self.token_url
        )
        self._store_tokens(token_data)
    
    def _store_tokens(self, token_data: dict) -> None:
        import time
        self.access_token = token_data["access_token"]
        self.refresh_token = token_data.get("refresh_token", self.refresh_token)
        self.expires_at = time.time() + token_data.get("expires_in", 3600)
    
    def get_valid_token(self) -> str:
        """Returns a valid access token, refreshing if necessary"""
        import time
        if time.time() >= self.expires_at - 60:   # Refresh 60s before expiry
            token_data = refresh_access_token(
                self.refresh_token, self.client_id,
                self.client_secret, self.token_url
            )
            self._store_tokens(token_data)
        return self.access_token
```

### Token-Based Authentication (Common with LLM APIs)

```py
class BearerTokenAuth(requests.auth.AuthBase):
    """Custom auth class — clean way to attach a bearer token to all requests"""
    
    def __init__(self, token: str):
        self.token = token
    
    def __call__(self, request):
        request.headers["Authorization"] = f"Bearer {self.token}"
        return request


# Usage
auth = BearerTokenAuth(os.environ.get("API_TOKEN", "demo"))
# response = requests.get(url, auth=auth)


# Session-based pattern — reuses connection, sets default headers once
session = requests.Session()
session.headers.update({
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json",
    "User-Agent": "MyMLApp/1.0"
})

# All subsequent requests through this session include those headers
# response = session.get("https://api.example.com/data")
# response = session.post("https://api.example.com/predict", json=payload)
```

### Parsing JSON Responses

```py
import requests
import json

response = requests.get("https://api.github.com/users/torvalds/repos",
                        params={"per_page": 5})
repos = response.json()

# Safe nested access patterns
def safe_get(data: dict, *keys, default=None):
    """Safely navigate nested dictionaries/lists"""
    current = data
    for key in keys:
        try:
            current = current[key]
        except (KeyError, IndexError, TypeError):
            return default
    return current


for repo in repos:
    name = safe_get(repo, "name", default="Unknown")
    stars = safe_get(repo, "stargazers_count", default=0)
    owner_login = safe_get(repo, "owner", "login", default="Unknown")
    license_name = safe_get(repo, "license", "name", default="No license")
    
    print(f"{name} by {owner_login}: ⭐{stars} ({license_name})")


# Handling APIs that return different shapes based on success/error
def parse_api_response(response: requests.Response) -> dict:
    """
    Robust response parsing that handles common API response patterns.
    """
    try:
        data = response.json()
    except json.JSONDecodeError:
        return {
            "success": False,
            "error": "Invalid JSON response",
            "raw_text": response.text[:500]
        }
    
    if response.status_code >= 400:
        # Many APIs nest error details differently
        error_message = (
            safe_get(data, "error", "message") or
            safe_get(data, "error") or
            safe_get(data, "message") or
            f"HTTP {response.status_code}"
        )
        return {
            "success": False,
            "error": error_message,
            "status_code": response.status_code
        }
    
    return {"success": True, "data": data}


# Pydantic for robust response validation (industry standard)
from pydantic import BaseModel, Field, ValidationError
from typing import List, Optional

class GitHubRepo(BaseModel):
    """Schema for validating API response structure"""
    name: str
    full_name: str
    stargazers_count: int = Field(ge=0)
    description: Optional[str] = None
    language: Optional[str] = None
    
class GitHubUser(BaseModel):
    login: str
    public_repos: int
    followers: int


def fetch_validated_user(username: str) -> Optional[GitHubUser]:
    """Fetch and validate API response against a schema"""
    response = requests.get(f"https://api.github.com/users/{username}")
    
    if response.status_code != 200:
        print(f"Failed to fetch user: {response.status_code}")
        return None
    
    try:
        return GitHubUser(**response.json())
    except ValidationError as e:
        print(f"Response validation failed: {e}")
        return None


user = fetch_validated_user("torvalds")
if user:
    print(f"User: {user.login}, Repos: {user.public_repos}")
```

### Rate Limiting and Error Handling

### Exponential Backoff with Retries

```py
import time
import random
from functools import wraps
from typing import Callable, Type, Tuple


def retry_with_backoff(
    max_retries: int = 5,
    base_delay: float = 1.0,
    max_delay: float = 60.0,
    exceptions: Tuple[Type[Exception], ...] = (requests.exceptions.RequestException,)
) -> Callable:
    """
    Decorator implementing exponential backoff with jitter.
    Standard production pattern for API resilience.
    """
    def decorator(func: Callable) -> Callable:
        @wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            
            for attempt in range(max_retries):
                try:
                    return func(*args, **kwargs)
                
                except exceptions as e:
                    last_exception = e
                    
                    # Check if this is a retryable error
                    if isinstance(e, requests.exceptions.HTTPError):
                        status_code = e.response.status_code
                        
                        # Don't retry client errors (except 429)
                        if status_code in (400, 401, 403, 404, 422):
                            print(f"Non-retryable error ({status_code}): {e}")
                            raise
                        
                        # Respect Retry-After header for rate limits
                        if status_code == 429:
                            retry_after = e.response.headers.get("Retry-After")
                            if retry_after:
                                delay = float(retry_after)
                                print(f"Rate limited. Waiting {delay}s as instructed...")
                                time.sleep(delay)
                                continue
                    
                    if attempt == max_retries - 1:
                        print(f"Max retries ({max_retries}) exceeded")
                        raise
                    
                    # Exponential backoff with jitter
                    delay = min(base_delay * (2 ** attempt), max_delay)
                    jitter = random.uniform(0, delay * 0.1)
                    total_delay = delay + jitter
                    
                    print(f"Attempt {attempt + 1}/{max_retries} failed: {e}. "
                          f"Retrying in {total_delay:.2f}s...")
                    time.sleep(total_delay)
            
            raise last_exception
        
        return wrapper
    return decorator


@retry_with_backoff(max_retries=4, base_delay=1.0)
def fetch_with_retry(url: str) -> dict:
    """Example function with automatic retry on failure"""
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    return response.json()


# result = fetch_with_retry("https://api.github.com/users/torvalds")
```

### Client-Side Rate Limiting

```py
import time
from collections import deque
from threading import Lock


class RateLimiter:
    """
    Token bucket / sliding window rate limiter.
    Prevents YOUR client from exceeding API rate limits proactively,
    rather than reactively handling 429 errors.
    """
    
    def __init__(self, max_calls: int, period_seconds: float):
        self.max_calls = max_calls
        self.period = period_seconds
        self.call_times = deque()
        self.lock = Lock()
    
    def acquire(self) -> None:
        """Block until a call can be made within rate limits"""
        with self.lock:
            now = time.time()
            
            # Remove timestamps outside the current window
            while self.call_times and self.call_times[0] <= now - self.period:
                self.call_times.popleft()
            
            if len(self.call_times) >= self.max_calls:
                # Need to wait until the oldest call exits the window
                sleep_time = self.period - (now - self.call_times[0])
                if sleep_time > 0:
                    time.sleep(sleep_time)
                # Clean up again after waiting
                now = time.time()
                while self.call_times and self.call_times[0] <= now - self.period:
                    self.call_times.popleft()
            
            self.call_times.append(time.time())
    
    def __enter__(self):
        self.acquire()
        return self
    
    def __exit__(self, *args):
        pass


# Usage: limit to 10 calls per second
limiter = RateLimiter(max_calls=10, period_seconds=1.0)

def rate_limited_api_call(url: str) -> dict:
    with limiter:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        return response.json()


# Simulating multiple calls — limiter automatically paces them
# for i in range(20):
#     result = rate_limited_api_call("https://api.github.com/users/torvalds")
#     print(f"Call {i+1} completed")
```

### Building a Production-Grade API Client

```py
import requests
import time
import logging
from typing import Optional, Dict, Any, List
from dataclasses import dataclass, field


logger = logging.getLogger(__name__)


@dataclass
class APIClientConfig:
    base_url: str
    api_key: Optional[str] = None
    timeout: float = 30.0
    max_retries: int = 3
    rate_limit_calls: int = 60
    rate_limit_period: float = 60.0
    default_headers: Dict[str, str] = field(default_factory=dict)


class APIError(Exception):
    """Base exception for API client errors"""
    def __init__(self, message: str, status_code: int = None,
                 response_body: Any = None):
        super().__init__(message)
        self.status_code = status_code
        self.response_body = response_body


class RateLimitExceededError(APIError):
    """Raised when rate limit is hit and retries are exhausted"""
    pass


class AuthenticationError(APIError):
    """Raised for 401/403 responses"""
    pass


class BaseAPIClient:
    """
    Production-grade base class for API clients.
    Handles auth, retries, rate limiting, and error handling consistently.
    Subclass this for specific APIs (OpenAI, HuggingFace, custom services).
    """
    
    def __init__(self, config: APIClientConfig):
        self.config = config
        self.session = requests.Session()
        
        headers = {"Content-Type": "application/json"}
        if config.api_key:
            headers["Authorization"] = f"Bearer {config.api_key}"
        headers.update(config.default_headers)
        self.session.headers.update(headers)
        
        self._rate_limiter = RateLimiter(
            config.rate_limit_calls, config.rate_limit_period
        )
    
    def _request(self,
                 method: str,
                 endpoint: str,
                 params: Optional[Dict] = None,
                 json_data: Optional[Dict] = None,
                 retry_count: int = 0) -> Dict:
        """Core request method with full error handling"""
        
        url = f"{self.config.base_url.rstrip('/')}/{endpoint.lstrip('/')}"
        
        self._rate_limiter.acquire()
        
        try:
            logger.debug(f"{method} {url} | params={params}")
            
            response = self.session.request(
                method=method,
                url=url,
                params=params,
                json=json_data,
                timeout=self.config.timeout
            )
            
            return self._handle_response(response, method, endpoint,
                                          params, json_data, retry_count)
        
        except requests.exceptions.Timeout:
            if retry_count < self.config.max_retries:
                wait = 2 ** retry_count
                logger.warning(f"Timeout, retrying in {wait}s "
                              f"({retry_count+1}/{self.config.max_retries})")
                time.sleep(wait)
                return self._request(method, endpoint, params,
                                    json_data, retry_count + 1)
            raise APIError(f"Request timed out after {self.config.max_retries} retries")
        
        except requests.exceptions.ConnectionError as e:
            if retry_count < self.config.max_retries:
                wait = 2 ** retry_count
                logger.warning(f"Connection error, retrying in {wait}s")
                time.sleep(wait)
                return self._request(method, endpoint, params,
                                    json_data, retry_count + 1)
            raise APIError(f"Connection failed: {e}")
    
    def _handle_response(self, response: requests.Response,
                         method: str, endpoint: str,
                         params: Optional[Dict],
                         json_data: Optional[Dict],
                         retry_count: int) -> Dict:
        """Centralized response handling and error classification"""
        
        if response.status_code == 200 or response.status_code == 201:
            try:
                return response.json()
            except ValueError:
                return {"raw_content": response.text}
        
        if response.status_code == 429:
            if retry_count < self.config.max_retries:
                retry_after = float(response.headers.get("Retry-After", 2 ** retry_count))
                logger.warning(f"Rate limited (429). Waiting {retry_after}s...")
                time.sleep(retry_after)
                return self._request(method, endpoint, params,
                                    json_data, retry_count + 1)
            raise RateLimitExceededError(
                "Rate limit exceeded and max retries exhausted",
                status_code=429
            )
        
        if response.status_code in (401, 403):
            raise AuthenticationError(
                f"Authentication failed: {response.text[:200]}",
                status_code=response.status_code
            )
        
        if response.status_code >= 500:
            if retry_count < self.config.max_retries:
                wait = 2 ** retry_count
                logger.warning(f"Server error {response.status_code}, "
                              f"retrying in {wait}s")
                time.sleep(wait)
                return self._request(method, endpoint, params,
                                    json_data, retry_count + 1)
            raise APIError(
                f"Server error after retries: {response.status_code}",
                status_code=response.status_code,
                response_body=response.text[:500]
            )
        
        # Other 4xx errors — don't retry
        raise APIError(
            f"Request failed: {response.status_code} — {response.text[:300]}",
            status_code=response.status_code,
            response_body=self._safe_json(response)
        )
    
    @staticmethod
    def _safe_json(response: requests.Response) -> Any:
        try:
            return response.json()
        except ValueError:
            return response.text[:500]
    
    def get(self, endpoint: str, params: Optional[Dict] = None) -> Dict:
        return self._request("GET", endpoint, params=params)
    
    def post(self, endpoint: str, json_data: Optional[Dict] = None) -> Dict:
        return self._request("POST", endpoint, json_data=json_data)
    
    def put(self, endpoint: str, json_data: Optional[Dict] = None) -> Dict:
        return self._request("PUT", endpoint, json_data=json_data)
    
    def delete(self, endpoint: str) -> Dict:
        return self._request("DELETE", endpoint)
    
    def close(self) -> None:
        self.session.close()
    
    def __enter__(self):
        return self
    
    def __exit__(self, *args):
        self.close()
```

### OpenAI API Quickstart

```py
class OpenAIClient(BaseAPIClient):
    """
    Production-ready OpenAI API client built on BaseAPIClient.
    Demonstrates a real-world LLM API integration pattern.
    """
    
    def __init__(self, api_key: Optional[str] = None):
        api_key = api_key or os.environ.get("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("OPENAI_API_KEY not found in environment")
        
        config = APIClientConfig(
            base_url="https://api.openai.com/v1",
            api_key=api_key,
            timeout=60.0,
            max_retries=3,
            rate_limit_calls=50,
            rate_limit_period=60.0
        )
        super().__init__(config)
    
    def chat_completion(self,
                        messages: List[Dict[str, str]],
                        model: str = "gpt-4o-mini",
                        temperature: float = 0.7,
                        max_tokens: Optional[int] = None,
                        **kwargs) -> Dict:
        """Send a chat completion request"""
        payload = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            **kwargs
        }
        if max_tokens:
            payload["max_tokens"] = max_tokens
        
        return self.post("chat/completions", json_data=payload)
    
    def get_completion_text(self, messages: List[Dict[str, str]],
                            **kwargs) -> str:
        """Convenience method: returns just the text response"""
        response = self.chat_completion(messages, **kwargs)
        return response["choices"][0]["message"]["content"]
    
    def create_embedding(self, text: str,
                         model: str = "text-embedding-3-small") -> List[float]:
        """Generate an embedding vector for text"""
        response = self.post("embeddings", json_data={
            "model": model,
            "input": text
        })
        return response["data"][0]["embedding"]
    
    def create_embeddings_batch(self, texts: List[str],
                                model: str = "text-embedding-3-small") -> List[List[float]]:
        """Generate embeddings for multiple texts in one request (more efficient)"""
        response = self.post("embeddings", json_data={
            "model": model,
            "input": texts
        })
        # Results may not preserve order — sort by index to be safe
        sorted_data = sorted(response["data"], key=lambda x: x["index"])
        return [item["embedding"] for item in sorted_data]


# Usage example (requires valid API key)
def demo_openai_usage():
    """
    Demonstrates the client. Requires OPENAI_API_KEY environment variable.
    """
    try:
        client = OpenAIClient()
        
        # Simple chat completion
        response_text = client.get_completion_text([
            {"role": "system", "content": "You are a helpful AI assistant."},
            {"role": "user", "content": "Explain RAG in one sentence."}
        ], model="gpt-4o-mini", temperature=0.3)
        
        print(f"Response: {response_text}")
        
        # Embedding generation
        embedding = client.create_embedding("Machine learning is fascinating")
        print(f"Embedding dimension: {len(embedding)}")
        
        # Batch embeddings (more efficient than individual calls)
        texts = ["First document", "Second document", "Third document"]
        embeddings = client.create_embeddings_batch(texts)
        print(f"Generated {len(embeddings)} embeddings")
        
    except ValueError as e:
        print(f"Configuration error: {e}")
    except AuthenticationError as e:
        print(f"Authentication failed: {e}")
    except RateLimitExceededError as e:
        print(f"Rate limited: {e}")
    except APIError as e:
        print(f"API error: {e}")


# demo_openai_usage()   # Uncomment to run with a real API key
```

### HuggingFace API Quickstart

```py
class HuggingFaceInferenceClient(BaseAPIClient):
    """
    Client for HuggingFace's hosted Inference API.
    Useful for running models without hosting your own infrastructure.
    """
    
    def __init__(self, api_key: Optional[str] = None):
        api_key = api_key or os.environ.get("HF_API_TOKEN")
        if not api_key:
            raise ValueError("HF_API_TOKEN not found in environment")
        
        config = APIClientConfig(
            base_url="https://api-inference.huggingface.co/models",
            api_key=api_key,
            timeout=30.0,
            max_retries=3,
            rate_limit_calls=30,
            rate_limit_period=60.0
        )
        super().__init__(config)
    
    def text_classification(self, text: str,
                            model: str = "distilbert-base-uncased-finetuned-sst-2-english"
                            ) -> List[Dict]:
        """Run text classification (sentiment, etc.)"""
        response = self.post(model, json_data={"inputs": text})
        return response
    
    def text_generation(self, prompt: str,
                        model: str = "gpt2",
                        max_new_tokens: int = 50) -> str:
        """Generate text continuation"""
        response = self.post(model, json_data={
            "inputs": prompt,
            "parameters": {"max_new_tokens": max_new_tokens}
        })
        return response[0]["generated_text"]
    
    def feature_extraction(self, text: str,
                           model: str = "sentence-transformers/all-MiniLM-L6-v2"
                           ) -> List[float]:
        """Get sentence embeddings"""
        response = self.post(model, json_data={"inputs": text})
        return response
    
    def summarization(self, text: str,
                      model: str = "facebook/bart-large-cnn",
                      max_length: int = 130) -> str:
        """Summarize text"""
        response = self.post(model, json_data={
            "inputs": text,
            "parameters": {"max_length": max_length}
        })
        return response[0]["summary_text"]


def demo_huggingface_usage():
    """Demonstrates HuggingFace Inference API usage"""
    try:
        client = HuggingFaceInferenceClient()
        
        sentiment = client.text_classification(
            "This course on AI engineering is absolutely fantastic!"
        )
        print(f"Sentiment: {sentiment}")
        
        summary = client.summarization(
            """Machine learning is a subset of artificial intelligence that
            enables systems to learn and improve from experience without being
            explicitly programmed. It focuses on developing computer programs
            that can access data and use it to learn for themselves."""
        )
        print(f"Summary: {summary}")
        
    except ValueError as e:
        print(f"Configuration error: {e}")
    except APIError as e:
        print(f"API error: {e}")


# demo_huggingface_usage()
```

### Building a Simple API Client (REST Wrapper Pattern)

```py
class WeatherAPIClient(BaseAPIClient):
    """
    Example: wrapping a third-party REST API cleanly.
    This pattern generalizes to ANY REST API integration.
    """
    
    def __init__(self, api_key: str):
        config = APIClientConfig(
            base_url="https://api.openweathermap.org/data/2.5",
            timeout=10.0,
            max_retries=2,
            rate_limit_calls=60,
            rate_limit_period=60.0
        )
        super().__init__(config)
        self.api_key = api_key
    
    def get_current_weather(self, city: str, units: str = "metric") -> Dict:
        """Get current weather for a city"""
        return self.get("weather", params={
            "q": city,
            "appid": self.api_key,
            "units": units
        })
    
    def get_forecast(self, city: str, days: int = 5) -> Dict:
        """Get weather forecast"""
        return self.get("forecast", params={
            "q": city,
            "appid": self.api_key,
            "cnt": days * 8   # API returns 3-hour intervals
        })


# This same pattern applies to:
# - Vector database APIs (Pinecone, Weaviate, Qdrant)
# - Search APIs (Google Search, Bing, Tavily)
# - Payment APIs (Stripe)
# - Communication APIs (Twilio, SendGrid)
# - Any internal microservice your team builds
```

### Webhooks and Async Patterns (Conceptual)

```py
"""
Some APIs use webhooks for long-running operations instead of polling.

POLLING pattern (simpler, used for fine-tuning jobs, batch jobs):
"""

def poll_until_complete(client: BaseAPIClient,
                        job_id: str,
                        poll_interval: float = 5.0,
                        max_wait: float = 600.0) -> Dict:
    """Poll a long-running job until it completes"""
    start_time = time.time()
    
    while time.time() - start_time < max_wait:
        job_status = client.get(f"jobs/{job_id}")
        
        status = job_status.get("status")
        print(f"Job {job_id}: {status}")
        
        if status in ("completed", "succeeded"):
            return job_status
        if status in ("failed", "cancelled"):
            raise APIError(f"Job {job_id} ended with status: {status}")
        
        time.sleep(poll_interval)
    
    raise TimeoutError(f"Job {job_id} did not complete within {max_wait}s")


"""
WEBHOOK pattern (more efficient, requires a publicly accessible endpoint):

1. Your app registers a webhook URL with the API provider
2. Your app starts a long-running job and gets back a job ID
3. The provider calls YOUR webhook URL when the job completes
4. Your webhook handler (a small web server) processes the notification

This requires running a web server (FastAPI/Flask) to receive callbacks —
covered in depth in Part 12 (MLOps & Deployment).
"""

# Minimal webhook receiver example (FastAPI) for reference:
webhook_example_code = '''
from fastapi import FastAPI, Request

app = FastAPI()

@app.post("/webhooks/job-complete")
async def handle_job_completion(request: Request):
    payload = await request.json()
    job_id = payload.get("job_id")
    status = payload.get("status")
    print(f"Received webhook: job {job_id} status {status}")
    # Process the completed job...
    return {"received": True}
'''
print(webhook_example_code)
```

### Common Mistakes

### Not Setting Timeouts

```py
# WRONG — request can hang indefinitely
response = requests.get("https://api.example.com/data")

# CORRECT — always set a timeout
response = requests.get("https://api.example.com/data", timeout=10)
```

### Ignoring Status Codes

# WRONG — assumes success, crashes confusingly later
response = requests.get(url)
data = response.json()["result"]   # KeyError if request actually failed!

# CORRECT
response = requests.get(url, timeout=10)
response.raise_for_status()        # Raises informative exception on 4xx/5xx
data = response.json()["result"]

### Hardcoding Credentials

# WRONG — credentials committed to version control forever
API_KEY = "sk-proj-abc123..."

# CORRECT
API_KEY = os.environ.get("API_KEY")

### Not Closing Sessions

# WRONG in long-running applications — connection pool leak
def make_many_requests(urls):
    for url in urls:
        requests.get(url)   # New connection setup overhead each time

# CORRECT — reuse a session
def make_many_requests(urls):
    with requests.Session() as session:
        for url in urls:
            session.get(url)   # Reuses underlying TCP connections

### Retrying Non-Idempotent Requests Blindly

```py
# DANGEROUS — retrying a POST that creates a resource might create duplicates
@retry_with_backoff(max_retries=3)
def create_order(order_data):
    return requests.post("https://api.example.com/orders", json=order_data)

# SAFER — use idempotency keys (supported by Stripe, OpenAI, many payment APIs)
def create_order_safely(order_data, idempotency_key):
    headers = {"Idempotency-Key": idempotency_key}
    return requests.post("https://api.example.com/orders",
                         json=order_data, headers=headers)
```

### Interview Questions

### Beginner Level

What is the difference between GET and POST requests?

GET retrieves data and should not modify server state — parameters are typically passed in the URL query string, and GET requests can be cached and are idempotent (calling it multiple times has the same effect as calling it once). POST submits data to create a resource or trigger processing — parameters go in the request body, POST requests are not idempotent by default (calling twice may create two resources), and POST responses are generally not cached.

What does a 429 status code mean and how should you handle it?

429 "Too Many Requests" means you have exceeded the API's rate limit. The correct handling is to check for a Retry-After header (which tells you how many seconds to wait) and pause before retrying, ideally with exponential backoff if no header is present. You should never retry immediately in a tight loop, as this worsens the situation and may lead to your API key being temporarily or permanently blocked.

Why should API keys never be hardcoded in source code?

Hardcoded keys get committed to version control history permanently — even if removed in a later commit, they remain accessible in the git history and can be extracted by anyone with repository access, including in public repositories where automated bots actively scan for leaked credentials. The correct practice is to store keys in environment variables or secret management systems, loaded at runtime, with the actual .env file or secrets excluded via .gitignore.

### Intermediate Level

Explain exponential backoff and why jitter is added to it.

Exponential backoff increases the wait time between retries exponentially (e.g., 1s, 2s, 4s, 8s) rather than retrying immediately or at a fixed interval. This gives a struggling server time to recover and reduces load during outages. Jitter adds a small random amount to each delay to prevent the "thundering herd" problem — if many clients all failed at the same moment and all retry using the exact same backoff schedule, they will all hit the server simultaneously again at each retry attempt, effectively synchronizing their retries into repeated traffic spikes. Random jitter spreads out these retries.

What is the difference between client-side rate limiting and handling 429 responses reactively?

Reactive handling waits for the server to reject a request with 429, then backs off — this wastes a request attempt and risks the API provider flagging excessive violations. Proactive client-side rate limiting (e.g., a token bucket or sliding window limiter) tracks your own request history and deliberately paces requests to stay under the known limit before sending them, preventing 429 errors from occurring in the first place. Production systems typically use both: proactive limiting as the primary defense, with reactive backoff as a safety net for unexpected limit changes or shared-quota scenarios.

How would you design an API client to handle both transient and permanent failures differently?

Classify errors by type: 5xx server errors, timeouts, and connection errors are transient and should be retried with exponential backoff, since the same request will likely succeed once the underlying issue resolves. 4xx client errors (except 429) — like 400 Bad Request or 422 Validation Error — are permanent for that exact request because the request itself is malformed; retrying without modification will fail identically every time. 401/403 authentication errors should not be retried blindly either, since retrying with the same invalid credentials will never succeed — instead, trigger a credential refresh flow if available, or fail immediately with a clear error pointing to configuration. This classification logic should live centrally in the API client's error handling, not scattered across calling code.

### Advanced Level

Design a resilient batch processing system for sending thousands of requests to an LLM API with rate limits.

Use an async architecture with asyncio and a Semaphore to limit concurrent in-flight requests to a safe number below the provider's concurrent connection limit. Implement a token bucket rate limiter that tracks both request-per-minute AND token-per-minute limits (LLM APIs often have both). Queue requests with priority levels if some are more time-sensitive. Implement per-request retry with exponential backoff and jitter, capped at a reasonable max attempt count, with permanently failed requests written to a dead-letter file for later inspection rather than blocking the entire batch. Track and log token usage and costs in real time. Implement checkpointing so that if the batch process crashes partway through, it can resume from where it left off rather than reprocessing already-completed requests — this is typically done by writing completed results to a JSONL file incrementally and checking on resume which IDs are already present.

### Practical Exercises

Exercise 1: Build a GitHubClient class (using BaseAPIClient) with methods: get_user(username), get_user_repos(username), search_repos(query, language=None). Handle the GitHub API's specific rate limit headers (X-RateLimit-Remaining, X-RateLimit-Reset).

Exercise 2: Implement a BatchEmbeddingService that takes a list of 10,000 texts, batches them into groups of 100, sends them to a mock embedding API with simulated rate limits and occasional failures, and writes results incrementally to a JSONL file with resume capability.

Exercise 3: Write a CircuitBreaker class that wraps any API client method — after 5 consecutive failures, it "opens" the circuit and immediately fails all calls for 30 seconds without even attempting the request, then allows a single "trial" request to test if the service has recovered.

Exercise 4: Build a request/response logging middleware for BaseAPIClient that records every request (method, URL, duration, status code) to a structured JSONL log file, with sensitive headers (Authorization) redacted.

Exercise 5: Implement a MultiProviderLLMClient that wraps multiple LLM API clients (e.g., OpenAI, Anthropic, a mock provider) behind a single interface, automatically falling back to the next provider if the primary one fails or is rate-limited.

### Mini Project: Production LLM API Gateway

```py
# llm_api_gateway.py
# A complete, production-grade gateway for calling LLM APIs
# Combines: authentication, retries, rate limiting, caching,
# cost tracking, and multi-provider fallback

import time
import json
import hashlib
import logging
from pathlib import Path
from dataclasses import dataclass, field
from typing import Optional, Dict, List, Callable, Any
from enum import Enum
from collections import deque
from threading import Lock

logging.basicConfig(level=logging.INFO,
                    format="%(asctime)s | %(levelname)s | %(message)s")
logger = logging.getLogger("llm_gateway")


# ── Enums and Data Classes ────────────────────────────────────────────────────

class ProviderStatus(Enum):
    HEALTHY = "healthy"
    DEGRADED = "degraded"
    DOWN = "down"


@dataclass
class LLMRequest:
    messages: List[Dict[str, str]]
    model: str
    temperature: float = 0.7
    max_tokens: Optional[int] = None
    
    def cache_key(self) -> str:
        """Generate a deterministic cache key for this request"""
        payload = json.dumps({
            "messages": self.messages,
            "model": self.model,
            "temperature": self.temperature,
            "max_tokens": self.max_tokens
        }, sort_keys=True)
        return hashlib.sha256(payload.encode()).hexdigest()


@dataclass
class LLMResponse:
    text: str
    provider: str
    model: str
    input_tokens: int
    output_tokens: int
    latency_ms: float
    cached: bool = False
    
    @property
    def total_tokens(self) -> int:
        return self.input_tokens + self.output_tokens


@dataclass
class ProviderConfig:
    name: str
    cost_per_1k_input: float
    cost_per_1k_output: float
    max_retries: int = 3
    rate_limit_rpm: int = 60   # requests per minute


# ── Rate Limiter ──────────────────────────────────────────────────────────────

class TokenBucketLimiter:
    """Thread-safe sliding-window rate limiter"""
    
    def __init__(self, max_calls: int, period_seconds: float = 60.0):
        self.max_calls = max_calls
        self.period = period_seconds
        self._calls = deque()
        self._lock = Lock()
    
    def acquire(self) -> None:
        with self._lock:
            now = time.time()
            while self._calls and self._calls[0] <= now - self.period:
                self._calls.popleft()
            
            if len(self._calls) >= self.max_calls:
                wait = self.period - (now - self._calls[0])
                if wait > 0:
                    logger.debug(f"Rate limiting: sleeping {wait:.2f}s")
                    time.sleep(wait)
            
            self._calls.append(time.time())
    
    def current_usage(self) -> int:
        with self._lock:
            now = time.time()
            while self._calls and self._calls[0] <= now - self.period:
                self._calls.popleft()
            return len(self._calls)


# ── Response Cache ────────────────────────────────────────────────────────────

class ResponseCache:
    """Simple file-based cache for LLM responses (avoids redundant API costs)"""
    
    def __init__(self, cache_dir: str = ".llm_cache", ttl_seconds: float = 3600):
        self.cache_dir = Path(cache_dir)
        self.cache_dir.mkdir(exist_ok=True)
        self.ttl = ttl_seconds
        self._memory_cache: Dict[str, tuple] = {}   # key -> (response, timestamp)
    
    def get(self, key: str) -> Optional[LLMResponse]:
        # Check memory cache first (fastest)
        if key in self._memory_cache:
            response, timestamp = self._memory_cache[key]
            if time.time() - timestamp < self.ttl:
                return response
            del self._memory_cache[key]
        
        # Check disk cache
        cache_file = self.cache_dir / f"{key}.json"
        if cache_file.exists():
            age = time.time() - cache_file.stat().st_mtime
            if age < self.ttl:
                with open(cache_file, "r") as f:
                    data = json.load(f)
                response = LLMResponse(**data, cached=True)
                self._memory_cache[key] = (response, time.time())
                return response
            else:
                cache_file.unlink()   # Expired
        
        return None
    
    def set(self, key: str, response: LLMResponse) -> None:
        self._memory_cache[key] = (response, time.time())
        
        cache_file = self.cache_dir / f"{key}.json"
        data = {
            "text": response.text,
            "provider": response.provider,
            "model": response.model,
            "input_tokens": response.input_tokens,
            "output_tokens": response.output_tokens,
            "latency_ms": response.latency_ms
        }
        with open(cache_file, "w") as f:
            json.dump(data, f)


# ── Cost Tracker ──────────────────────────────────────────────────────────────

class CostTracker:
    """Tracks API usage and costs across providers"""
    
    def __init__(self, log_file: str = "llm_usage.jsonl"):
        self.log_file = log_file
        self.total_cost = 0.0
        self.total_calls = 0
        self.provider_costs: Dict[str, float] = {}
    
    def record(self, response: LLMResponse, config: ProviderConfig) -> float:
        if response.cached:
            cost = 0.0   # Cached responses cost nothing
        else:
            cost = (
                (response.input_tokens / 1000) * config.cost_per_1k_input +
                (response.output_tokens / 1000) * config.cost_per_1k_output
            )
        
        self.total_cost += cost
        self.total_calls += 1
        self.provider_costs[response.provider] = (
            self.provider_costs.get(response.provider, 0) + cost
        )
        
        record = {
            "timestamp": time.time(),
            "provider": response.provider,
            "model": response.model,
            "input_tokens": response.input_tokens,
            "output_tokens": response.output_tokens,
            "cost": round(cost, 6),
            "cached": response.cached,
            "latency_ms": response.latency_ms
        }
        
        with open(self.log_file, "a") as f:
            f.write(json.dumps(record) + "\n")
        
        return cost
    
    def summary(self) -> Dict:
        return {
            "total_calls": self.total_calls,
            "total_cost_usd": round(self.total_cost, 4),
            "cost_by_provider": {k: round(v, 4) for k, v in self.provider_costs.items()},
            "avg_cost_per_call": round(self.total_cost / max(self.total_calls, 1), 6)
        }


# ── Mock Providers (simulating real API behavior) ────────────────────────────

class MockLLMProvider:
    """
    Simulates an LLM API provider with realistic behavior:
    occasional failures, rate limits, and variable latency.
    """
    
    def __init__(self, config: ProviderConfig, failure_rate: float = 0.1):
        self.config = config
        self.failure_rate = failure_rate
        self.status = ProviderStatus.HEALTHY
        self._consecutive_failures = 0
        self.limiter = TokenBucketLimiter(config.rate_limit_rpm, 60.0)
    
    def call(self, request: LLMRequest) -> LLMResponse:
        import random
        
        self.limiter.acquire()
        
        start = time.perf_counter()
        
        # Simulate occasional failures
        if random.random() < self.failure_rate:
            self._consecutive_failures += 1
            if self._consecutive_failures >= 3:
                self.status = ProviderStatus.DEGRADED
            raise ConnectionError(f"{self.config.name}: simulated transient failure")
        
        self._consecutive_failures = 0
        self.status = ProviderStatus.HEALTHY
        
        # Simulate processing time
        time.sleep(random.uniform(0.05, 0.2))
        
        input_text = " ".join(m["content"] for m in request.messages)
        input_tokens = len(input_text.split()) * 2   # Rough approximation
        output_text = f"[{self.config.name} response to: {input_text[:50]}...]"
        output_tokens = len(output_text.split()) * 2
        
        latency_ms = (time.perf_counter() - start) * 1000
        
        return LLMResponse(
            text=output_text,
            provider=self.config.name,
            model=request.model,
            input_tokens=input_tokens,
            output_tokens=output_tokens,
            latency_ms=latency_ms
        )


# ── Circuit Breaker ───────────────────────────────────────────────────────────

class CircuitBreaker:
    """Prevents repeated calls to a failing provider"""
    
    def __init__(self, failure_threshold: int = 3, recovery_timeout: float = 10.0):
        self.failure_threshold = failure_threshold
        self.recovery_timeout = recovery_timeout
        self.failures = 0
        self.opened_at: Optional[float] = None
    
    def is_open(self) -> bool:
        if self.opened_at is None:
            return False
        if time.time() - self.opened_at >= self.recovery_timeout:
            logger.info("Circuit breaker entering half-open state (trial allowed)")
            return False
        return True
    
    def record_success(self) -> None:
        self.failures = 0
        self.opened_at = None
    
    def record_failure(self) -> None:
        self.failures += 1
        if self.failures >= self.failure_threshold and self.opened_at is None:
            self.opened_at = time.time()
            logger.warning(f"Circuit breaker OPENED after {self.failures} failures")


# ── Main Gateway ──────────────────────────────────────────────────────────────

class LLMGateway:
    """
    Production-grade gateway for LLM API calls.
    Handles: caching, multi-provider fallback, circuit breaking,
    cost tracking, and retries — all transparently.
    """
    
    def __init__(self, providers: List[tuple],
                 cache_enabled: bool = True,
                 cache_ttl: float = 3600):
        """
        providers: list of (MockLLMProvider, priority) tuples,
                   ordered by preference (first = primary)
        """
        self.providers = providers
        self.circuit_breakers = {
            provider.config.name: CircuitBreaker()
            for provider, _ in providers
        }
        self.cache = ResponseCache(ttl_seconds=cache_ttl) if cache_enabled else None
        self.cost_tracker = CostTracker()
    
    def call(self, request: LLMRequest) -> LLMResponse:
        """
        Execute an LLM request with full resilience:
        1. Check cache
        2. Try each provider in priority order
        3. Skip providers with open circuit breakers
        4. Track cost and log the result
        """
        
        # Step 1: Check cache
        if self.cache:
            cache_key = request.cache_key()
            cached_response = self.cache.get(cache_key)
            if cached_response:
                logger.info(f"Cache HIT for request to {request.model}")
                return cached_response
        
        # Step 2: Try providers in order
        last_error = None
        
        for provider, config in self.providers:
            breaker = self.circuit_breakers[config.name]
            
            if breaker.is_open():
                logger.info(f"Skipping {config.name}: circuit breaker open")
                continue
            
            try:
                logger.info(f"Trying provider: {config.name}")
                response = self._call_with_retry(provider, request, config)
                
                breaker.record_success()
                
                # Step 3: Cache successful response
                if self.cache:
                    self.cache.set(request.cache_key(), response)
                
                # Step 4: Track cost
                cost = self.cost_tracker.record(response, config)
                logger.info(f"Success via {config.name} | "
                          f"tokens={response.total_tokens} | "
                          f"cost=${cost:.6f} | "
                          f"latency={response.latency_ms:.1f}ms")
                
                return response
            
            except Exception as e:
                logger.warning(f"{config.name} failed: {e}")
                breaker.record_failure()
                last_error = e
                continue
        
        raise RuntimeError(
            f"All providers failed or unavailable. Last error: {last_error}"
        )
    
    def _call_with_retry(self, provider: MockLLMProvider,
                         request: LLMRequest,
                         config: ProviderConfig) -> LLMResponse:
        """Retry logic for a single provider"""
        last_error = None
        
        for attempt in range(config.max_retries):
            try:
                return provider.call(request)
            except Exception as e:
                last_error = e
                if attempt < config.max_retries - 1:
                    wait = 2 ** attempt
                    logger.debug(f"{config.name} attempt {attempt+1} failed, "
                                f"retrying in {wait}s")
                    time.sleep(wait)
        
        raise last_error
    
    def get_stats(self) -> Dict:
        """Get gateway statistics"""
        return {
            "cost_summary": self.cost_tracker.summary(),
            "circuit_breaker_states": {
                name: "OPEN" if cb.is_open() else "CLOSED"
                for name, cb in self.circuit_breakers.items()
            }
        }


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    
    # Configure providers (primary → fallback order)
    primary_config = ProviderConfig(
        name="primary-gpt", cost_per_1k_input=0.0025, cost_per_1k_output=0.01,
        max_retries=2, rate_limit_rpm=100
    )
    fallback_config = ProviderConfig(
        name="fallback-claude", cost_per_1k_input=0.003, cost_per_1k_output=0.015,
        max_retries=2, rate_limit_rpm=100
    )
    
    primary_provider = MockLLMProvider(primary_config, failure_rate=0.4)  # Flaky!
    fallback_provider = MockLLMProvider(fallback_config, failure_rate=0.05)
    
    gateway = LLMGateway(
        providers=[
            (primary_provider, primary_config),
            (fallback_provider, fallback_config)
        ],
        cache_enabled=True
    )
    
    # Simulate a batch of requests
    prompts = [
        "Explain transformers in simple terms",
        "What is RAG?",
        "Explain transformers in simple terms",   # Duplicate — should hit cache
        "What is fine-tuning?",
        "How does attention work?",
        "What is RAG?",                            # Duplicate — should hit cache
    ]
    
    print("=" * 60)
    print("  LLM GATEWAY DEMO")
    print("=" * 60)
    
    for i, prompt in enumerate(prompts, 1):
        request = LLMRequest(
            messages=[{"role": "user", "content": prompt}],
            model="gpt-4o-mini",
            temperature=0.7
        )
        
        print(f"\n--- Request {i}: '{prompt[:40]}' ---")
        try:
            response = gateway.call(request)
            print(f"Provider: {response.provider} | Cached: {response.cached}")
            print(f"Response: {response.text[:80]}")
        except RuntimeError as e:
            print(f"FAILED: {e}")
    
    print("\n" + "=" * 60)
    print("  GATEWAY STATISTICS")
    print("=" * 60)
    stats = gateway.get_stats()
    print(json.dumps(stats, indent=2))
```

### Chapter Summary

- REST APIs use HTTP methods (GET, POST, PUT, PATCH, DELETE) on resource URLs, with status codes communicating success (2xx), client errors (4xx), and server errors (5xx)

- Always set explicit timeout values and call raise_for_status() to fail fast and clearly on errors

- Store credentials in environment variables or .env files — never hardcode API keys in source code

- 429 (rate limit) errors should be handled with exponential backoff and respect for Retry-After headers; 4xx client errors generally should not be retried unmodified

- Proactive client-side rate limiting (token bucket / sliding window) prevents hitting limits rather than just reacting to them

- A production API client should centralize error classification, retry logic, and authentication in a reusable base class

- Cache deterministic API responses (especially for LLM calls) to reduce cost and latency on repeated requests

- Circuit breakers stop calling a failing service temporarily, preventing wasted retries and cascading failures

- Multi-provider fallback patterns increase resilience for critical LLM-dependent applications

- Use idempotency keys for non-idempotent operations (like payment or resource creation) when retrying

### Cheat Sheet

```py
import requests, os

# Basic request with timeout and error handling
response = requests.get(url, timeout=10, headers={"Authorization": f"Bearer {key}"})
response.raise_for_status()
data = response.json()

# POST with JSON body
response = requests.post(url, json={"key": "value"}, timeout=10)

# Session (reuse connections + default headers)
session = requests.Session()
session.headers.update({"Authorization": f"Bearer {key}"})
session.get(url)

# Environment variables for secrets
api_key = os.environ.get("API_KEY")

# Retry with exponential backoff (manual pattern)
for attempt in range(max_retries):
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        break
    except requests.exceptions.RequestException:
        time.sleep(2 ** attempt)

# Status code categories
# 2xx success | 4xx your error (don't retry except 429) | 5xx their error (retry)
```

### Revision Notes

- GET = read (idempotent, cacheable); POST = create/process (not idempotent by default)

- 429 = rate limited → backoff + respect Retry-After; 401/403 = auth issue → don't blindly retry

- Always: timeout=, raise_for_status(), never hardcode keys

- requests.Session() reuses TCP connections — use for multiple calls to the same host

- Exponential backoff + jitter prevents thundering herd on retries

- Client-side rate limiting (proactive) > reactive 429 handling alone

- Circuit breaker: stop calling a failing service for a cooldown period, then allow a trial request

- Cache deterministic LLM responses by hashing the full request payload

- Idempotency keys make retries of resource-creating POST requests safe

### Further Reading

- requests Documentation: https://requests.readthedocs.io/

- HTTP Status Codes Reference: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

- OpenAI API Reference: https://platform.openai.com/docs/api-reference

- HuggingFace Inference API Docs: https://huggingface.co/docs/api-inference/

- Stripe's API Best Practices (idempotency, retries): https://stripe.com/docs/api/idempotent_requests

### Assignment

Build a Multi-Provider Embedding Service with Full Resilience:

- Create an abstract EmbeddingProvider interface with a .embed(texts: List[str]) -> List[List[float]] method

- Implement at least two mock providers with different simulated latency and failure characteristics

- Build an EmbeddingGateway that: caches embeddings by text hash (embeddings are deterministic, perfect for caching), falls back between providers on failure, batches requests efficiently (don't send one text per API call), tracks cost per provider, and implements a circuit breaker per provider

- Add a BatchEmbeddingJob class that processes a large list of texts (10,000+), writes results incrementally to a JSONL file, supports resuming from a partial run (check which text hashes are already in the output file), and produces a final summary report (success rate, total cost, cache hit rate, time taken)

- Write a CLI script that runs the batch job on a sample text file and prints the final report

