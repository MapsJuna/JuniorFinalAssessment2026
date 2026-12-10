
package za.co.junior.api;

import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.qameta.allure.Allure;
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

        // Make the credentials effectively final for the Allure steps
        final String resolvedAdminEmail = adminEmail;
        final String resolvedAdminPassword = adminPassword;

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

        // STEP 1: Register new user
        Response response = Allure.step("Register new user", () -> {

            Response registrationResponse =
                    given()
                            .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                            .contentType(ContentType.JSON)
                            .body(requestBody)
                            .when()
                            .post("/register");

            Assert.assertEquals(registrationResponse.statusCode(), 201);

            return registrationResponse;
        });

        String userId = response.jsonPath().getString("data.id");

        System.out.println("Registration status: " + response.statusCode());
        System.out.println("Registration content type: " + response.getContentType());
        System.out.println("Registration response: " + response.asString());
        System.out.println("Registered User ID: " + userId);
        System.out.println("Registration Email: " + email);

        // STEP 2: Admin login
        String adminToken = Allure.step("Admin login", () -> {

            String loginBody = """
                    {
                        "email": "%s",
                        "password": "%s"
                    }
                    """.formatted(resolvedAdminEmail, resolvedAdminPassword);

            Response loginResponse =
                    given()
                            .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                            .contentType(ContentType.JSON)
                            .body(loginBody)
                            .when()
                            .post("/login");

            Assert.assertEquals(loginResponse.statusCode(), 200);

            String token = loginResponse.jsonPath().getString("data.token");

            Assert.assertNotNull(token, "Admin token was not returned");

            System.out.println("Admin login successful");
            System.out.println("Admin token captured successfully");

            return token;
        });

        // STEP 3: Approve newly registered user
        Response approvalResponse = Allure.step("Approve newly registered user", () -> {

            Response approval =
                    given()
                            .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                            .header("Authorization", "Bearer " + adminToken)
                            .when()
                            .put("/admin/users/" + userId + "/approve");

            Assert.assertEquals(approval.statusCode(), 200);

            Assert.assertEquals(
                    approval.jsonPath().getString("data.approvalStatus"),
                    "approved"
            );

            return approval;
        });

        System.out.println("Approval Status: " + approvalResponse.statusCode());
        System.out.println("Approval Response: " + approvalResponse.asPrettyString());

        // STEP 4: Change user role to Admin
        Response roleResponse = Allure.step("Change user role to admin", () -> {

            String roleBody = """
                    {
                        "role": "admin"
                    }
                    """;

            Response role =
                    given()
                            .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                            .header("Authorization", "Bearer " + adminToken)
                            .contentType(ContentType.JSON)
                            .body(roleBody)
                            .when()
                            .put("/admin/users/" + userId + "/role");

            Assert.assertEquals(role.statusCode(), 200);

            Assert.assertEquals(
                    role.jsonPath().getString("data.role"),
                    "admin"
            );

            return role;
        });

        System.out.println("Role Update Status: " + roleResponse.statusCode());
        System.out.println("Role Update Response: " + roleResponse.asPrettyString());

        // STEP 5: Login with newly registered user
        String newUserLoginBody = """
                {
                    "email": "%s",
                    "password": "SecurePass123@"
                }
                """.formatted(email);

        Response newUserLoginResponse = Allure.step("Login with newly registered user", () -> {

            Response login =
                    given()
                            .baseUri("https://www.ndosiautomation.co.za/APIDEV")
                            .contentType(ContentType.JSON)
                            .body(newUserLoginBody)
                            .when()
                            .post("/login");

            Assert.assertEquals(login.statusCode(), 200);

            return login;
        });

        System.out.println("New User Login Status: " + newUserLoginResponse.statusCode());

        // Do not print the complete login response because it contains a JWT token.
        System.out.println("New user login successful");

        // STEP 6: Verify new user's role and approval status
        Allure.step("Verify new user role and approval status", () -> {

            Assert.assertEquals(
                    newUserLoginResponse.jsonPath().getString("data.user.role"),
                    "admin"
            );

            Assert.assertEquals(
                    newUserLoginResponse.jsonPath().getString("data.user.approvalStatus"),
                    "approved"
            );

            System.out.println("New user role verified as admin");
            System.out.println("New user approval status verified as approved");
        });
    }
}
