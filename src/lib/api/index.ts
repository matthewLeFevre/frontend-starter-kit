type RequestConfig = {
  path: string;
  body?: any;
  auth?: boolean;
};

export default class Api {
  name: string;
  key?: string;
  baseUrl: string;

  constructor({ key, baseUrl = '', name }: { key?: string; baseUrl?: string, name: string }) {
    this.key = key;
    this.baseUrl = baseUrl;
    this.name = name;
  }

  private getHeaders(auth?: boolean): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (auth) {
      headers['Authorization'] = `Bearer ${this.key}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('Content-Type');
    const isJson = contentType?.includes('application/json');
    const responseBody = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      const error = new Error(
        `HTTP ${response.status} - ${response.statusText}: ${JSON.stringify(responseBody)}`
      );
      (error as any).status = response.status;
      (error as any).body = responseBody;
      throw error;
    }

    return responseBody as T;
  }

  async head({ path, auth }: RequestConfig): Promise<Response> {
    if (auth && !this.isAuthenticated()) throw new Error(`[${this.name} API] Is not authenticated.`);
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'HEAD',
      headers: this.getHeaders(auth),
      credentials: "include"
    });

    return response;
  }

  async get<T = any>({ path, auth }: RequestConfig): Promise<T> {
    if (auth && !this.isAuthenticated()) throw new Error(`[${this.name} API] Is not authenticated.`);
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'GET',
      headers: this.getHeaders(auth),
      credentials: "include"
    });

    return this.handleResponse<T>(response);
  }

  async post<T = any>({ path, body, auth }: RequestConfig): Promise<T> {
    if (auth && !this.isAuthenticated()) throw new Error(`[${this.name} API] Is not authenticated.`);
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'POST',
      headers: this.getHeaders(auth),
      body: JSON.stringify(body),
      credentials: "include"
    });

    return this.handleResponse<T>(response);
  }

  async put<T = any>({ path, body, auth }: RequestConfig): Promise<T> {
    if (auth && !this.isAuthenticated()) throw new Error(`[${this.name} API] Is not authenticated.`);
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'PUT',
      headers: this.getHeaders(auth),
      body: JSON.stringify(body),
      credentials: "include"
    });

    return this.handleResponse<T>(response);
  }

  async delete<T = any>({ path, auth }: RequestConfig): Promise<T> {
    if (auth && !this.isAuthenticated()) throw new Error(`[${this.name} API] Is not authenticated.`);
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: 'DELETE',
      headers: this.getHeaders(auth),
      credentials: "include"
    });

    return this.handleResponse<T>(response);
  }

  isAuthenticated() {
    return Boolean(this.key);
  }
}