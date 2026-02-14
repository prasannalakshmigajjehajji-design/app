import requests
import sys
from datetime import datetime
import json

class EmbroideryAPITester:
    def __init__(self, base_url="https://embroidery-designs-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.session = requests.Session()
        self.tests_run = 0
        self.tests_passed = 0
        self.errors = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = self.session.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = self.session.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = self.session.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = self.session.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json() if response.text.strip() else {}
                    return success, response_data
                except:
                    return success, {"message": "Response not JSON"}
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                self.errors.append(f"{name}: {error_msg}")
                print(f"❌ Failed - {error_msg}")
                try:
                    print(f"   Response: {response.text[:200]}")
                except:
                    print("   Response: (unable to decode)")

            return success, {}

        except requests.exceptions.Timeout:
            error_msg = f"Request timeout"
            self.errors.append(f"{name}: {error_msg}")
            print(f"❌ Failed - {error_msg}")
            return False, {}
        except Exception as e:
            error_msg = f"Error: {str(e)}"
            self.errors.append(f"{name}: {error_msg}")
            print(f"❌ Failed - {error_msg}")
            return False, {}

    def test_categories(self):
        """Test categories endpoint"""
        success, response = self.run_test(
            "Get Categories",
            "GET",
            "categories",
            200
        )
        if success:
            categories = response.get('categories', [])
            expected_categories = ['neck', 'border', 'saree', 'logo', 'bridal', 'kids']
            found_categories = [cat['id'] for cat in categories]
            
            if all(cat in found_categories for cat in expected_categories):
                print(f"   ✅ All expected categories found: {found_categories}")
                return True
            else:
                print(f"   ❌ Missing categories. Expected: {expected_categories}, Found: {found_categories}")
                return False
        return success

    def test_designs(self):
        """Test designs endpoint"""
        success, response = self.run_test(
            "Get All Designs",
            "GET",
            "designs",
            200
        )
        if success:
            designs = response if isinstance(response, list) else []
            print(f"   📊 Found {len(designs)} designs")
            
            # Test category filtering
            success2, response2 = self.run_test(
                "Get Designs by Category",
                "GET",
                "designs?category=neck",
                200
            )
            
            # Test search functionality
            success3, response3 = self.run_test(
                "Search Designs",
                "GET",
                "designs?search=embroidery",
                200
            )
            
            return success and success2 and success3
        return success

    def test_contact(self):
        """Test contact endpoint"""
        contact_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "phone": "9999999999",
            "message": "Test message from automated testing",
            "language": "en"
        }
        
        success, response = self.run_test(
            "Submit Contact Form",
            "POST",
            "contact",
            200,
            data=contact_data
        )
        return success

    def test_auth_me_unauthenticated(self):
        """Test auth/me without authentication"""
        success, response = self.run_test(
            "Get Current User (Unauthenticated)",
            "GET",
            "auth/me",
            401  # Should return 401 for unauthenticated requests
        )
        return success

    def test_protected_endpoints_unauthenticated(self):
        """Test admin endpoints without authentication"""
        test_data = {
            "name": "Test Design",
            "category": "neck",
            "description": "Test description",
            "image_base64": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
        }
        
        # Test create design without auth
        success1, _ = self.run_test(
            "Create Design (Unauthenticated)",
            "POST",
            "designs",
            403,  # Should return 403 for unauthorized access
            data=test_data
        )
        
        # Test delete design without auth
        success2, _ = self.run_test(
            "Delete Design (Unauthenticated)",
            "DELETE",
            "designs/test-id",
            403,  # Should return 403 for unauthorized access
        )
        
        return success1 and success2

def main():
    print("🚀 Starting Embroidery Website API Tests")
    print("=" * 50)
    
    tester = EmbroideryAPITester()
    
    # Run all tests
    results = []
    results.append(("Categories API", tester.test_categories()))
    results.append(("Designs API", tester.test_designs()))
    results.append(("Contact Form", tester.test_contact()))
    results.append(("Auth Check (Unauthenticated)", tester.test_auth_me_unauthenticated()))
    results.append(("Protected Endpoints", tester.test_protected_endpoints_unauthenticated()))
    
    # Print summary
    print("\n" + "=" * 50)
    print("📊 TEST SUMMARY")
    print("=" * 50)
    
    for test_name, passed in results:
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{test_name}: {status}")
    
    print(f"\nOverall: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.errors:
        print("\n❌ ERRORS FOUND:")
        for error in tester.errors:
            print(f"   - {error}")
    
    return 0 if len(tester.errors) == 0 else 1

if __name__ == "__main__":
    sys.exit(main())