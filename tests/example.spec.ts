import { test, expect } from '@playwright/test';

let authToken: string

test.beforeAll(" Setup the token", async({request}) => {

   const tokenResponse = await request.post("https://conduit-api.bondaracademy.com/api/users/login", {
      data: {"user":{"email":"sb21693@gmail.com","password":"Test@1234"}}
   })

   const tokenResponseJSON = await tokenResponse.json()
   authToken = 'Token ' + tokenResponseJSON.user.token
})

test('Get Test Tags', async ({ request }) => {
   const tagResponse = await request.get("https://conduit-api.bondaracademy.com/api/tags")
   const tagResponseJSON = await tagResponse.json()

   expect(tagResponse.status()).toBe(200)
   expect(tagResponseJSON.tags[0]).toEqual("Test")
   expect(tagResponseJSON.tags.length).toBeGreaterThanOrEqual(10)
   //console.log(tagResponseJSON)
});

test(" Test Article" , async({ request}) =>{

   const articleResponse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0")
   const articleResponseJSON = await articleResponse.json()

   expect(articleResponse.status()).toBe(200)
   //expect(articleResponseJSON.tags[0]).toEqual("Test")
   expect(articleResponseJSON.articles.length).toBeGreaterThanOrEqual(10)
});

test("Create and delete article", async({request}) =>{

   const createArticle = await request.post("https://conduit-api.bondaracademy.com/api/articles/", {
      data: {
         "article": {
        "title": "test3",
        "description": "tst description",
        "body": "test again",
        "tagList": []
         }
      },
      headers: {
         authorization: authToken
      }
   })

   const createArticleJSON = await createArticle.json()
   expect(createArticle.status()).toBe(201)
   expect(createArticleJSON.article.title).toEqual('test3')
   const slugId = createArticleJSON.article.slug

   const newArticelResponse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0", {
      headers: {
         authorization: authToken
      }
   })
   const newArticleJSON = await newArticelResponse.json()
   expect(newArticelResponse.status()).toBe(200)
   expect(newArticleJSON.articles[0].title).toEqual('test3')

   const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
       headers: {
         authorization: authToken
      }
   })

   expect(deleteResponse.status()).toBe(204)
}) 


test("Create, Update and delete article", async({request}) =>{

   const createArticle = await request.post("https://conduit-api.bondaracademy.com/api/articles/", {
      data: {
         "article": {
        "title": "test3",
        "description": "tst description",
        "body": "test again",
        "tagList": []
         }
      },
      headers: {
         authorization: authToken
      }
   })

   const createArticleJSON = await createArticle.json()
   expect(createArticle.status()).toBe(201)
   expect(createArticleJSON.article.title).toEqual('test3')
   const slugId = createArticleJSON.article.slug


   const updateResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
      data: {
         "article": {
        "title": "test3 updated",
        "description": "tst description",
        "body": "test again",
        "tagList": []
         }
      },headers: {
         authorization: authToken
      }
   })

   const updateResponseJSON = await updateResponse.json()
   expect(updateResponse.status()).toBe(200)
   const newSlugId = updateResponseJSON.article.slug


   const newArticelResponse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0", {
      headers: {
         authorization: authToken
      }
   })
   const newArticleJSON = await newArticelResponse.json()
   expect(newArticelResponse.status()).toBe(200)
   expect(newArticleJSON.articles[0].title).toEqual('test3 updated')

   const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${newSlugId}`, {
       headers: {
         authorization: authToken
      }
   })

   expect(deleteResponse.status()).toBe(204)
}) 