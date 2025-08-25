export const testApiResponse = (url: string, response: object) => {
  return async (context: any) => {
    await context.route(url, route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    }));
  };
};