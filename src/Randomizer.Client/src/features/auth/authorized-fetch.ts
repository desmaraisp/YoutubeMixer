import { auth } from "./firebase-auth"

async function getHeaders(headers?: HeadersInit): Promise<HeadersInit> {
	return {
		...headers,
		Authorization: `Bearer ${await auth.currentUser?.getIdToken()}`
	};
};

const customFetch = async <T>(
	url: string,
	options: RequestInit,
): Promise<T> => {
	const requestHeaders = await getHeaders(options.headers);

	const requestInit: RequestInit = {
		...options,
		headers: requestHeaders,
	};

	const request = new Request(url, requestInit);
	const response = await fetch(request);
	const data = await getBody<T>(response);
	const res = { status: response.status, data }

	if(!response.ok) {
		return Promise.reject(res)
	}

	return res as T;
};
export default customFetch;

const getBody = <T>(c: Response | Request): Promise<T> => {
  const contentType = c.headers.get('content-type');

  if (contentType && contentType.includes('json')) {
    return c.json();
  }

  return c.text() as Promise<T>;
};