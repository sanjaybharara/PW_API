import { APIRequestContext, expect } from "@playwright/test"

export class RequestHandler {

    private request : APIRequestContext
    private baseUrl: string 
    private defaultBaseUrl: string
    private apiPath: string = ''
    private apiQuery: object = {}
    private apiHeaders: Record<string, string> = {}
    private apiBody: object = {}

    constructor(request: APIRequestContext, apiBaseUrl: string){
        this.request = request
        this.defaultBaseUrl = apiBaseUrl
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
        const response = await this.request.get(url, {
            headers: this.apiHeaders
        })

        expect(response.status()).toBe(Status)
        const responseJSON = await response.json()
        return responseJSON
    }

    getUrl(){
        const url = new URL(`${this.baseUrl ?? this.defaultBaseUrl}${this.apiPath}`)
        for(const [key, value] of Object.entries(this.apiQuery)){
            url.searchParams.append(key, value)
        }
        return url.toString()
    }
}