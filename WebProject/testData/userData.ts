
export function generateUserData() {

    const uniqueNumber = Date.now();

    return {
        firstName: "Junior",
        lastName: "Tester",
        email: `junior${uniqueNumber}@gmail.com`,
        password: "Junior@123"
    };

}
