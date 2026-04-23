export const sendJSONResponse = (res, statusCode, payload) => {
    res.setHeader('Content-Type', 'application/json')
    /* cros origin resource sharing (CORS) for any one who wants
       res.setHeader('Access-Control-Allow-Origin', '*')
       res.setHeader('Access-Control-Allow-Methods', 'GET')
      */
    res.statusCode = statusCode
    res.end(JSON.stringify(payload))
}