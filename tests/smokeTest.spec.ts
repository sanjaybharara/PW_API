import { test } from '../utils/fixtures';
import { expect } from "../utils/custom-expect"


let authToken: string

test.beforeAll(" Setup the token", async ({ api, config }) => {

        const tokenResponse = await api
                .path("/users/login")
                .body({ "user": { "email": config.userEmail , "password": config.userPassword } })
                .postRequest(200)

        authToken = 'Token ' + tokenResponse.user.token
        
})

test("first test", async ({ api }) => {

        const response = await api
                .path("/articles")
                .params({ limit: 10, offset: 0 })
                .getRequest(200)

        expect(response.articles.length).shouldBeGreaterThanOrEqual(10)
        expect(response.articlesCount).shouldEqual(10)
})

test("Create and delete article", async ({ api }) => {

        const createArticle = await api
                .path("/articles/")
                .body({ "article": { "title": "test3", "description": "tst description", "body": "test again", "tagList": [] } })
                .header({ authorization: authToken })
                .postRequest(201)

        expect(createArticle.article.title).shouldEqual('test3')
        const slugId = createArticle.article.slug

        const newArticelResponse = await api
                .path("/articles")
                .params({ limit: 10, offset: 0 })
                .header({ authorization: authToken })
                .getRequest(200)

        expect(newArticelResponse.articles[0].title).shouldEqual('test3')

        await api
                .path(`/articles/${slugId}`)
                .header({ authorization: authToken })
                .deleteRequest(204)

        const newArticelDeleteResponse = await api
                .path("/articles")
                .params({ limit: 10, offset: 0 })
                .header({ authorization: authToken })
                .getRequest(200)

        expect(newArticelDeleteResponse.articles[0].title).not.shouldEqual('test3')

})

test("Create update and delete article", async ({ api }) => {

        const createArticle = await api
                .path("/articles/")
                .body({ "article": { "title": "test3", "description": "tst description", "body": "test again", "tagList": [] } })
                .header({ authorization: authToken })
                .postRequest(201)

        expect(createArticle.article.title).shouldEqual('test3')
        const slugId = createArticle.article.slug

        const updateArticle = await api
                .path(`/articles/${slugId}`)
                .body({ "article": { "title": "test updated", "description": "tst description", "body": "test again", "tagList": [] } })
                .header({ authorization: authToken })
                .putRequest(200)

        expect(updateArticle.article.title).shouldEqual('test updated')
        const slugIdNew = updateArticle.article.slug


        const newArticelResponse = await api
                .path("/articles")
                .params({ limit: 10, offset: 0 })
                .header({ authorization: authToken })
                .getRequest(200)

        expect(newArticelResponse.articles[0].title).shouldEqual('test updated')

        await api
                .path(`/articles/${slugIdNew}`)
                .header({ authorization: authToken })
                .deleteRequest(204)

        const newArticelDeleteResponse = await api
                .path("/articles")
                .params({ limit: 10, offset: 0 })
                .header({ authorization: authToken })
                .getRequest(200)

        expect(newArticelDeleteResponse.articles[0].title).not.shouldEqual('test updated')

}) 