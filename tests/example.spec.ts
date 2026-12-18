import { test, expect } from '@playwright/test';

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

test(" Test Example" , async({ request}) =>{

   const articleResponse = await request.get("https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0")
   const articleResponseJSON = await articleResponse.json()

   expect(articleResponse.status()).toBe(200)
   //expect(articleResponseJSON.tags[0]).toEqual("Test")
   expect(articleResponseJSON.articles.length).toBeGreaterThanOrEqual(10)
});

