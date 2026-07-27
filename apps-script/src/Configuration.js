const Configuration = (() => {

    const scriptProperties = PropertiesService.getScriptProperties();

    function get(key) {

        const value = scriptProperties.getProperty(key);

        if (value === null || value === "") {
            throw new Error(`Missing Script Property: ${key}`);
        }

        return value;
    }

    function getNumber(key) {

        const value = Number(get(key));

        if (isNaN(value)) {
            throw new Error(`${key} must be a number.`);
        }

        return value;
    }
    
    function getJson(key) {

        const value = get(key);

        try {
            return JSON.parse(value);
        } catch (error) {
            throw new ConfigurationError(
                `Invalid JSON for Script Property: ${key}`
            );
        }

    }

    return Object.freeze({
        get,
        getNumber,
        getJson
    });

})();