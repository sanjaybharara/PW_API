const processENV = process.env.TEST_ENV
const env = processENV || 'dev'
console.log('Test environment is:' + env)


const config = {
    apiUrl: 'https://conduit-api.bondaracademy.com/api',
    userEmail: 'sb21693@gmail.com',
    userPassword: 'Test@1234'
}

if( env === 'qa'){
    config.userEmail = 'sb21694@gmail.com',
    config.userPassword = 'Test@1234'
}

export {config}