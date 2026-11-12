import queryString from "query-string";

export async function exchangeCodeForAccessToken(code) {
    const GITHUB_ACCESS_TOKEN_URL='https://github.com/login/oauth/access_token';
    const {REDIRECT_URL, CLIENT_ID, CLIENT_SECRET} = proccess.env;

    const params = {
        code,
        grant_type: 'authorization_code',
        redirect_uri: REDIRECT_URL,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET
    };
}