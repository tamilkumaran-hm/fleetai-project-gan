import logging
import time

logger = logging.getLogger('apps')


class AuditLogMiddleware:
    """Logs every API request with user, method, path, status, and duration."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start = time.time()
        response = self.get_response(request)
        duration_ms = round((time.time() - start) * 1000, 2)

        user = getattr(request, 'user', None)
        user_str = str(user) if user and user.is_authenticated else 'anonymous'

        if request.path.startswith('/api/'):
            logger.info(
                f"[AUDIT] {request.method} {request.path} "
                f"| user={user_str} "
                f"| status={response.status_code} "
                f"| {duration_ms}ms"
            )

        return response
