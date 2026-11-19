import qs from "query-string";
import axios from "axios";

export async function exchangeCodeForAccessToken(code) {
    const GITHUB_ACCESS_TOKEN_URL='https://github.com/login/oauth/access_token';
    const {REDIRECT_URL, CLIENT_ID, CLIENT_SECRET} = process.env;

    const params = {
        code,
        grant_type: 'authorization_code',
        redirect_uri: REDIRECT_URL,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET
    };

    const { data } = await axios.post(GITHUB_ACCESS_TOKEN_URL, params, {
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const parsedData = qs.parse(data);

    if (parsedData.error) {
        throw new Error(`GitHub: ${parsedData.error} - ${parsedData.error_description}`);
    }

    return parsedData.access_token;
}

export async function fetchUser(token){
    const config = {
        headers: { 'Authorization': `Bearer ${token}` }
    };

    const [userResponse, emailResponse] = await Promise.all([
        axios.get("https://api.github.com/user", config),
        axios.get("https://api.github.com/user/emails", config),
    ]);

    return {
        ...userResponse.data,
        emails: emailResponse.data,
    };
}