export const successResponse = (data: any) => ({
  status: 'success',
  data
});

export const errorResponse = (message: string, code: number = 500) => ({
  status: 'error',
  message,
  code
});