import { env } from "cloudflare:workers";

const checkAuth = async () => {
  // Get the token from the KV store
  const bearer = await env.FORMS_WORKER.get("BASECAMP_BEARER");

  let authRequest: Response | undefined = undefined;
  if (bearer) {
    // Check to see if the token is still valid
    authRequest = await fetch(
      "https://launchpad.37signals.com/authorization.json",
      {
        method: "GET",
        headers: new Headers({
          Authorization: "Bearer " + bearer.toString(),
        }),
      }
    );
  }

  // We are not authorized
  if (!authRequest || authRequest.status !== 200) {
    // Fetch the endpoint to get a new token
    const refreshResponse = await fetch(
      `https://launchpad.37signals.com/authorization/token?` +
        `type=refresh&` +
        `refresh_token=${await env.FORMS_WORKER.get("BASECAMP_REFRESH_TOKEN")}&` +
        `client_id=${await env.FORMS_WORKER.get("BASECAMP_CLIENT_ID")}&` +
        `redirect_uri=${await env.FORMS_WORKER.get("BASECAMP_REDIRECT_URI")}` +
        `&client_secret=${await env.FORMS_WORKER.get("BASECAMP_CLIENT_SECRET")}`,
      {
        method: "POST",
      }
    );
    // We have our new token now
    const newToken = (await refreshResponse.json()) as {
      access_token: string;
      expires_in: number;
    };
    // Put the new bearer token to the KV store
    await env.FORMS_WORKER.put("BASECAMP_BEARER", newToken.access_token);
  }
};

export { checkAuth };