const forecast = async (latitude, longitude, callback) => {
    const url = new URL(
        'https://api.open-meteo.com/v1/forecast'
    )

    url.searchParams.set('latitude', latitude)
    url.searchParams.set('longitude', longitude)
    url.searchParams.set('current', 'temperature_2m')
    url.searchParams.set('daily',
        'temperature_2m_max,temperature_2m_min,precipitation_probability_max'
    )
    url.searchParams.set('timezone', 'auto')
    url.searchParams.set('forecast_days', '1')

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
        return callback('Unable to connect to weather service!')
    }

    if (!body.current || !body.daily) {
        return callback('Unable to retrieve weather information.')
    }

    const temperature = body.current.temperature_2m
    const high = body.daily.temperature_2m_max[0]
    const low = body.daily.temperature_2m_min[0]
    const rain = body.daily.precipitation_probability_max[0]

    callback(undefined,
        `It is currently ${temperature}°C. ` +
        `The high today is ${high}°C, ` +
        `with a low of ${low}°C. ` +
        `Today's maximum precipitation probability is ${rain}%.`
    )
}

module.exports = forecast
