#!/usr/bin/env python3
import json
import re
import sys


def emit(payload: dict, code: int = 0) -> None:
    print(json.dumps(payload, ensure_ascii=True))
    raise SystemExit(code)


def main() -> None:
    raw = sys.stdin.read().strip()
    if not raw:
        emit({"permission": "allow"})

    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        # Fail-open behavior: invalid input should not block command execution.
        emit({"permission": "allow"})

    command = (data.get("command") or "").strip()
    normalized = re.sub(r"\s+", " ", command).lower()

    if not normalized:
        emit({"permission": "allow"})

    if re.search(r"\bgit\s+push\b.*\s--force(?:-with-lease)?\b", normalized):
        emit(
            {
                "permission": "deny",
                "user_message": "Hook zablokowal komenda: force push (`git push --force`).",
                "agent_message": "Blocked a force-push command for repository safety.",
            },
            code=2,
        )

    if re.search(r"\brm\s+-rf\b\s+(/|\.\.|~|/\*)", normalized):
        emit(
            {
                "permission": "deny",
                "user_message": "Hook zablokowal potencjalnie destrukcyjna komenda `rm -rf`.",
                "agent_message": "Blocked destructive rm -rf pattern.",
            },
            code=2,
        )

    if re.search(r"\b(curl|wget|nc)\b", normalized):
        emit(
            {
                "permission": "ask",
                "user_message": "Komenda moze wykonywac polaczenie sieciowe. Sprawdz przed uruchomieniem.",
                "agent_message": "Hook flagged a potential network command.",
            }
        )

    emit({"permission": "allow"})


if __name__ == "__main__":
    main()
