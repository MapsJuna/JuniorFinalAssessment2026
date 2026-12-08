
package za.co.junior.api;

import io.restassured.http.ContentType;
import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.Properties;

public class UserRegistrationTest {

    @Test
    public void registerNewUser() {

        // Load admin login details
        Properties config = new Properties();

        String adminEmail = System.getenv("ADMIN_EMAIL");
        String adminPassword = System.getenv("ADMIN_PASSWORD");

// If environment variables are not available, use config.properties
        if (adminEmail == null || adminPassword == null) {

            try (FileInputStream input = new FileInputStream("config.properties")) {
                config.load(input);
            } catch (IOException e) {
                throw new RuntimeException("Could not load config.properties", e);
            }

            adminEmail = config.getProperty("admin.email");
            adminPassword = config.getProperty("admin.password");
        }
        // Generate a unique email address
        String email = "junior.api." + System.currentTimeMillis() + "@gmail.com";

        // Registration details
        String requestBody = """
                {
                    "firstName": "Junior",
                    "lastName": "APITest",
                    "email": "%s",
                    "password": "SecurePass123@",
                    "confirmPassword": "SecurePass123@",
                    "groupId": "02215ab2-c57b-43e0-89f8-7538977ffda3"
                }
                """.formatted(email);

        // Send registration request
        Response response =
                given()
                        .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                        .contentType(ContentType.JSON)
                        .body(requestBody)
                        .when()
                        .post("/register");

        System.out.println("Registration status: " + response.statusCode());

        System.out.println("Registration content type: " + response.getContentType());

        System.out.println("Registration response: " + response.asString());

        // Capture the newly registered user's ID
        String userId = response.jsonPath().getString("data.id");

        System.out.println("Registered User ID: " + userId);

        // Display response
        System.out.println("Registration Email: " + email);
        System.out.println("Response Status: " + response.statusCode());
        System.out.println("Response Body: " + response.asPrettyString());

        // Admin login request
        String loginBody = """
        {
            "email": "%s",
            "password": "%s"
        }
        """.formatted(adminEmail, adminPassword);

        Response loginResponse =
                given()
                        .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                        .contentType(ContentType.JSON)
                        .body(loginBody)
                        .when()
                        .post("/login");

// Capture admin token
        String adminToken = loginResponse.jsonPath().getString("data.token");

// Verify admin login
        Assert.assertEquals(loginResponse.statusCode(), 200);
        Assert.assertNotNull(adminToken, "Admin token was not returned");

        System.out.println("Admin login successful");
        System.out.println("Admin token captured successfully");

        // Verify registration was successful
        Assert.assertEquals(response.statusCode(), 201);

        // Approve the newly registered user
        Response approvalResponse =
                given()
                        .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                        .header("Authorization", "Bearer " + adminToken)
                        .when()
                        .put("/admin/users/" + userId + "/approve");

// Display approval response
        System.out.println("Approval Status: " + approvalResponse.statusCode());
        System.out.println("Approval Response: " + approvalResponse.asPrettyString());

// Verify user approval
        Assert.assertEquals(approvalResponse.statusCode(), 200);
        Assert.assertEquals(
                approvalResponse.jsonPath().getString("data.approvalStatus"),
                "approved"
        );

        // Change user role to Admin
        String roleBody = """
        {
            "role": "admin"
        }
        """;

        Response roleResponse =
                given()
                        .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(ContentType.JSON)
                        .body(roleBody)
                        .when()
                        .put("/admin/users/" + userId + "/role");

// Display role response
        System.out.println("Role Update Status: " + roleResponse.statusCode());
        System.out.println("Role Update Response: " + roleResponse.asPrettyString());

// Verify role update
        Assert.assertEquals(roleResponse.statusCode(), 200);
        Assert.assertEquals(
                roleResponse.jsonPath().getString("data.role"),
                "admin"
        );

        // Login with the newly registered user
        String newUserLoginBody = """
        {
            "email": "%s",
            "password": "SecurePass123@"
        }
        """.formatted(email);

        Response newUserLoginResponse =
                given()
                        .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                        .contentType(ContentType.JSON)
                        .body(newUserLoginBody)
                        .when()
                        .post("/login");

// Display login response
        System.out.println("New User Login Status: " + newUserLoginResponse.statusCode());
        System.out.println("New User Login Response: " + newUserLoginResponse.asPrettyString());

// Verify login and admin role
        Assert.assertEquals(newUserLoginResponse.statusCode(), 200);

        Assert.assertEquals(
                newUserLoginResponse.jsonPath().getString("data.user.role"),
                "admin"
        );

        Assert.assertEquals(
                newUserLoginResponse.jsonPath().getString("data.user.approvalStatus"),
                "approved"
        );

        System.out.println("New user login successful");
        System.out.println("New user role verified as admin");
    }
}
