import { test} from '../utils/fixtures';
import { expect } from "@playwright/test"
import { RequestHandler } from '../utils/request-handler';

test("first test", async({api})=>{
    
   const response = await api
        .path("/articles")
        .params({limit:10, offset:0})
       // .header({"email":"sb21693@gmail.com","password":"Test@1234"})
        .getRequest(200)
        

        //expect(response.articles[0].title).toEqual("Test")
        expect(response.articles.length).toBeGreaterThanOrEqual(10)
})