import json

import requests


def test_jwt_creation():
    """Test JWT token creation endpoint"""
    url = "http://localhost:8000/api/token/"
    data = {"username": "admin2", "password": "admin"}

    print("Testing JWT token creation...")
    print(f"URL: {url}")
    print(f"Data: {data}")

    try:
        response = requests.post(url, json=data)
        print(f"Status Code: {response.status_code}")

        if response.status_code == 200:
            print("✅ SUCCESS: JWT tokens created successfully!")
            tokens = response.json()
            print("Response JSON:")
            print(json.dumps(tokens, indent=2))

            # Save tokens for future use
            if "access" in tokens:
                print(f"\nAccess token: {tokens['access'][:50]}...")
            if "refresh" in tokens:
                print(f"Refresh token: {tokens['refresh'][:50]}...")

            return tokens
        else:
            print(f"❌ FAILED: Request failed with status {response.status_code}")
            print(f"Response: {response.text}")
            return None

    except requests.exceptions.ConnectionError:
        print(
            "❌ ERROR: Could not connect to server. Make sure it's running on localhost:8000"
        )
        return None
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return None


def test_unauthorized_access():
    """Test accessing protected endpoint without authentication"""
    url = "http://localhost:8000/api/users/me/"

    print("\nTesting unauthorized access to /api/users/me/...")
    print(f"URL: {url}")

    try:
        response = requests.get(url)
        print(f"Status Code: {response.status_code}")

        if response.status_code == 401:
            print("✅ SUCCESS: Correctly received 401 Unauthorized")
        else:
            print(f"❌ UNEXPECTED: Expected 401 but got {response.status_code}")
            print(f"Response: {response.text}")

    except Exception as e:
        print(f"❌ ERROR: {e}")


def test_authorized_access(tokens):
    """Test accessing protected endpoint with JWT token"""
    if not tokens or "access" not in tokens:
        print("\n❌ Cannot test authorized access - no access token available")
        return

    url = "http://localhost:8000/api/users/me/"
    headers = {"Authorization": f"Bearer {tokens['access']}"}

    print("\nTesting authorized access to /api/users/me/...")
    print(f"URL: {url}")
    print(f"Using access token: {tokens['access'][:50]}...")

    try:
        response = requests.get(url, headers=headers)
        print(f"Status Code: {response.status_code}")

        if response.status_code == 200:
            print("✅ SUCCESS: Authorized access working!")
            print("User data:")
            print(json.dumps(response.json(), indent=2))
        else:
            print(f"❌ FAILED: Expected 200 but got {response.status_code}")
            print(f"Response: {response.text}")

    except Exception as e:
        print(f"❌ ERROR: {e}")


if __name__ == "__main__":
    print("=" * 60)
    print("Testing Django REST API JWT Authentication")
    print("=" * 60)

    # Test 1: Get JWT tokens
    tokens = test_jwt_creation()

    # Test 2: Test unauthorized access
    test_unauthorized_access()

    # Test 3: Test authorized access (if tokens were obtained)
    if tokens:
        test_authorized_access(tokens)

    print("\n" + "=" * 60)
    print("Testing complete!")
    print("=" * 60)
