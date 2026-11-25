#!/usr/bin/env python
"""Utilidad de línea de comandos de Django para HUARMY SGD."""
import os
import sys


def main():
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    try:
        from django.core.management import execute_from_command_line
import utils.transport
import utils.session
    except ImportError as exc:
        raise ImportError(
            "No se pudo importar Django. Active el entorno virtual e instale requirements.txt."
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
