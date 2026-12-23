import { APIRequestContext, expect } from "@playwright/test"
import { APILogger } from "./logger"

export class RequestHandler {

    private request : APIRequestContext
    private logger: APILogger
    private baseUrl: string 
    private defaultBaseUrl: string
    private apiPath: string = ''
    private apiQuery: object = {}
    private apiHeaders: Record<string, string> = {}
    private apiBody: object = {}

    constructor(request: APIRequestContext, apiBaseUrl: string, logger: APILogger){
        this.request = request
        this.defaultBaseUrl = apiBaseUrl
        this.logger = logger
    }

    url(url: string){
        this.baseUrl = url
        return this
    }

    path(path: string){
        this.apiPath = path
        return this
    }

    params(params: object){
        this.apiQuery = params
        return this
    }

    header(header: Record<string, string>){
        this.apiHeaders = header
        return this
    }

    body(body: object){
        this.apiBody = body
        return this
    }

    async getRequest(Status: number){
        const url = this.getUrl()
        this.logger.logRequest('GET', url, this.apiHeaders)
        const response = await this.request.get(url, {
            headers: this.apiHeaders
        })

        const actualStatus = response.status()
        const responseJSON = await response.json()

        this.logger.logResponse(actualStatus, responseJSON)
        this.statusCodeValidator(actualStatus, Status, this.getRequest )
        expect(actualStatus).toEqual(Status)
       
        return responseJSON
    }

    async postRequest(Status: number){
        const url = this.getUrl()
        this.logger.logRequest('POST', url, this.apiHeaders, this.apiBody)
        const response = await this.request.post(url, {
            headers: this.apiHeaders,
            data: this.apiBody
        })
        
        const actualStatus = response.status()
        const responseJSON = await response.json()

        this.logger.logResponse(actualStatus, responseJSON)
        this.statusCodeValidator(actualStatus, Status, this.postRequest )
        expect(actualStatus).toEqual(Status)

        return responseJSON
    }

    async putRequest(Status: number){
        const url = this.getUrl()
        this.logger.logRequest('PUT', url, this.apiHeaders, this.apiBody)
        const response = await this.request.put(url, {
            headers: this.apiHeaders,
            data : this.apiBody
        })
        const actualStatus = response.status()
        const responseJSON = await response.json()

        this.logger.logResponse(actualStatus, responseJSON)
        this.statusCodeValidator(actualStatus, Status, this.putRequest )
        expect(actualStatus).toEqual(Status)
        return responseJSON
    }

    async deleteRequest(Status: number){
        const url = this.getUrl()
        this.logger.logRequest('DELETE', url, this.apiHeaders)
        const response = await this.request.delete(url, {
            headers: this.apiHeaders
        })
        const actualStatus = response.status()

        this.logger.logResponse(actualStatus)
        this.statusCodeValidator(actualStatus, Status, this.getRequest )
        expect(actualStatus).toEqual(Status)

    }

    getUrl(){
        const url = new URL(`${this.baseUrl ?? this.defaultBaseUrl}${this.apiPath}`)
        for(const [key, value] of Object.entries(this.apiQuery)){
            url.searchParams.append(key, value)
        }
        return url.toString()
    }

    private statusCodeValidator(actualStatus: number, expectedStatus: number, callingMethod: Function){
        if(actualStatus !== expectedStatus){
            const logs = this.logger.getRecentLogs()
            const error = new Error(`Expected status ${expectedStatus} but got ${actualStatus} \n\n Recent API Activity: \n ${logs}`)
            Error.captureStackTrace(error, callingMethod)
            throw error
        }
    }
}

