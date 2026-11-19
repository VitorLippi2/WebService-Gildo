
import qs from "query-string";
import axios from "axios";

function redirectToGithub() {
  const GITHUB_AUTH_URL = 'https://github.com/login/oauth/authorize';
  const params = {
    response_type: 'code',
    scope: 'user',
    client_id: process.env.CLIENT_ID,
    redirect_uri: process.env.REDIRECT_URL,
  }

  const queryStrings = qs.stringify(params);
  const authorizationUrl = `${GITHUB_AUTH_URL}?${queryStrings}`;
  window.location.href = authorizationUrl;
}

window.onload = async () => {
  // button
  document.querySelector(".login").addEventListener("click", redirectToGithub);

  // checks if user is returning from github
  const { code } = qs.parseUrl(window.location.href).query;
  if(code) {
    try {
      const response = await axios.post(`${process.env.BACK_END_URL}/login`, { code });
      const { token } = response.data;
      localStorage.setItem("token", token);
      console.log("jwt:", token);

      const perfil = await axios.get(`${process.env.BACK_END_URL}/perfil`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("você está logado! Verifique o console");
      console.log("perfil:", perfil.data);
    } catch (err) {
      alert("Ops, deu erro! Verifique o console");
      console.log("err", err);
    }
  }
}