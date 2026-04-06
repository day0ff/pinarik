import { applyDecorators, HttpStatus } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

export const ApiErrorResponse = ({
  status,
  message,
}: {
  status: HttpStatus;
  message: string | Array<string>;
}) => {
  const isMessageArray = Array.isArray(message);
  const description = HttpStatus[status].replace(/_/g, ' ').toLowerCase();

  return applyDecorators(
    ApiResponse({
      status,
      description,
      schema: {
        type: 'object',
        properties: {
          message: {
            type: isMessageArray ? 'array' : 'string',
            ...(isMessageArray && { items: { type: 'string' } }),
            example: message,
          },
          timeStamp: {
            type: 'string',
            format: 'date-time',
            default: new Date().toISOString(),
          },
        },
      },
    }),
  );
};
