const geocode = async (address, callback) => {
    const url = new URL(
        'https://geocoding-api.open-meteo.com/v1/search'
    )

    url.searchParams.set('name', address)
    url.searchParams.set('count', '1')
    url.searchParams.set('language', 'en')

    let body

    try {
        const response = await fetch(url, {
            signal: AbortSignal.timeout(10000)
        })

        if (!response.ok) {
            throw new Error('HTTP error')
        }

        body = await response.json()
    } catch (error) {
        return callback('Unable to connect to location services!')
    }

    if (!body.results?.length) {
        return callback('Unable to find location. Try another search.')
    }

    const result = body.results[0]

    callback(undefined, {
        latitude: result.latitude,
        longitude: result.longitude,
        location: [result.name, result.admin1, result.country]
            .filter(Boolean).join(', ')
    })
}

module.exports = geocode
