import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendJSONResponse } from './utils/sendJSONResponse.js'
import { getDataByPathParams } from './utils/getDataByPathParams.js'
import { getDataByQueryParams } from './utils/getDataByQueryParams.js'


const PORT = 8000

const server = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB()

  const urlObj = new URL(req.url, `http://${req.headers.host}`)
  const queryObj = Object.fromEntries(urlObj.searchParams)
  console.log(queryObj)

  if (urlObj.pathname === '/api' && req.method === 'GET') {
    let filteredData = getDataByQueryParams(destinations, queryObj)
    console.log(queryObj)
    sendJSONResponse(res, 200, filteredData)
    // res.setHeader('Content-Type', 'application/json')
    // res.statusCode = 200
    // res.end(JSON.stringify(destinations))
  } else if (req.url.startsWith('/api/continent') && req.method === 'GET') {
    const continent = req.url.split('/').pop()
    const filteredData = getDataByPathParams(destinations, 'continent', continent)

    /*
    const filteredData = destinations.filter((destination) => {
      return destination.continent.toLowerCase() === continent.toLowerCase()
    })*/
    sendJSONResponse(res, 200, filteredData)
    // res.setHeader('Content-Type', 'application/json')
    // res.statusCode = 200
    // res.end(JSON.stringify(filteredData))
  } else if (req.url.startsWith('/api/country') && req.method === 'GET') {

    const country = req.url.split('/').pop()
    const filteredData = getDataByPathParams(destinations, 'country', country)

    /*const filteredData = destinations.filter((destination) => {
      return destination.country.toLowerCase() === country.toLowerCase()
    })*/
    sendJSONResponse(res, 200, filteredData)

  }
  else {
    sendJSONResponse(res, 404, ({
      error: "not found",
      message: "The requested route does not exist"
    }))
    // res.setHeader('Content-Type', 'application/json')
    // res.statusCode = 404
    // res.end(JSON.stringify({
    //   error: "not found",
    //   message: "The requested route does not exist"
    // })
    // )
  }
})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))
