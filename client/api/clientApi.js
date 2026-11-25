const API_URL = "http://localhost:3000"

const request = (endpoint, options = {}) => {
    return fetch(`${API_URL}${endpoint}`, options)
        .then(response => {
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`)
            }

            return response.status === 204 ? null : response.json()
        })
}

// Lay du lieu
export const get = endpoint => request(endpoint)

// Them
export const post = (endpoint, data) => request(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
})

// Sua / Update
export const patch = (endpoint, data) => request(endpoint, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
})

// Delete
export const remove = endpoint => request(endpoint, { method: "DELETE" })
