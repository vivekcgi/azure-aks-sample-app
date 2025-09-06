import { Request, ResponseToolkit, ServerRoute } from "@hapi/hapi"

export const getSample: ServerRoute = {
    path: '/api/sample',
    method: 'get',
    handler: async (_: Request, h: ResponseToolkit) => {
        return h.response("This is a sample route").code(200);
    }
 }

 export const createSample : ServerRoute = {
    path: '/api/sample',
    method: 'post',
    handler: async (request: Request, h: ResponseToolkit) => {
        return h.response({ message: 'sample has been created successfully', data: request.payload }).code(201);
    }
 }