module.exports = {
    default: {
        requireModule: ["ts-node/register"],
        require: [
            "utils/**/*.ts",
            "steps/**/*.ts"
        ],
        paths: [
            "resources/features/**/*.feature"
        ],
        format: [
            "progress",
            "allure-cucumberjs/reporter"
        ],
        formatOptions: {
            resultsDir: "allure-results"
        }
    }
};