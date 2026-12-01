const API_URL = import.meta.env.VITE_API_URL

async function yearGetter() {
    const url = `${API_URL}/year_getter`
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function liveTyphoonNames() {
    const url = `${API_URL}/get_live_typhoons_names`
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function getAutoTrackData(name) {
    const url = `${API_URL}/get_live_typhoons?name=${name}`
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function getNeighbors() {
    const url = `${API_URL}/neighbors`
    try {
        const response = await fetch(url, {
            method: 'GET',
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function getNames() {
    const url = `${API_URL}/neighbors_names`
    try {
        const response = await fetch(url, {
            method: 'GET',
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function getNeighborsWindSpeedAndPressure(database) {
    const url = `${API_URL}/neighbors_wind_speed_and_pressure/${database}`
    try {
        const response = await fetch(url, {
            method: 'GET',
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function getData(list_coordinates, database, range, neighbors, model) {
    const url = `${API_URL}/input`
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ coordinates: list_coordinates, database, range, neighbors, model })
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result
    } catch (error) {
        console.error(error.message);
    }
}

async function askBot(question) {
    console.log("yow")
    const res = await fetch(`${API_URL}/chat`, {
        method: "POST", headers: {
            'Content-Type': 'application/json'
        }, body: JSON.stringify({ question })
    });
    const data = await res.json();
    console.log(data)
    return data;
}

async function test(coordinates, range) {
    const url = `${API_URL}/test`
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ coordinates, range })
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result
    } catch (error) {
        console.error(error.message);
    }
}



export {
    getAutoTrackData,
    getNeighbors,
    getNames,
    getNeighborsWindSpeedAndPressure,
    getData,
    askBot,
    test,
    yearGetter,
    liveTyphoonNames,
};