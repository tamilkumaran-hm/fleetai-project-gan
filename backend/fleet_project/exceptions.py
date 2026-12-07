import logging
from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

logger = logging.getLogger(__name__)


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is not None:
        error_data = {
            'success': False,
            'status_code': response.status_code,
            'errors': response.data,
        }
        logger.warning(
            f"API error {response.status_code}: {response.data} "
            f"| view={context['view'].__class__.__name__}"
        )
        return Response(error_data, status=response.status_code)

    # Unhandled exception
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return Response(
        {'success': False, 'status_code': 500, 'errors': 'Internal server error'},
        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )
