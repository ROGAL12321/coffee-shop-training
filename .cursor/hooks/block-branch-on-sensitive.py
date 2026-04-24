#!/usr/bin/env python3
import json
import re
import subprocess
import sys
from typing import List, Tuple


def emit(payload: dict, code: int = 0) -> None:
    print(json.dumps(payload, ensure_ascii=True))
    raise SystemExit(code)


def run(cmd: List[str]) -> str:
    result = subprocess.run(cmd, capture_output=True, text=True, check=False)
    return result.stdout if result.returncode == 0 else ""


def extract_added_lines(diff_text: str) -> List[str]:
    added = []
    for line in diff_text.splitlines():
        if line.startswith("+++") or line.startswith("@@"):
            continue
        if line.startswith("+"):
            added.append(line[1:])
    return added


def compile_patterns() -> List[Tuple[str, re.Pattern]]:
    return [
        ("secret", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")),
        ("secret", re.compile(r"(?i)\b(api[_-]?key|secret|token|password|passwd)\b\s*[:=]\s*['\"][^'\"]{8,}['\"]")),
        ("secret", re.compile(r"(?i)\b(AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{10,})\b")),
        ("pii-email", re.compile(r"\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b", re.IGNORECASE)),
        ("pii-phone", re.compile(r"(?:(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d{3}[\s-]?\d{3}[\s-]?\d{3,4})")),
        ("pii-pesel", re.compile(r"\b\d{11}\b")),
        ("pii-card", re.compile(r"\b(?:\d[ -]*?){13,19}\b")),
    ]


def main() -> None:
    raw = sys.stdin.read().strip()
    if not raw:
        emit({"permission": "allow"})

    try:
        payload = json.loads(raw)
    except json.JSONDecodeError:
        emit({"permission": "allow"})

    command = (payload.get("command") or "").strip()
    if "create-branch-safe.sh" not in command:
        emit({"permission": "allow"})

    staged = run(["git", "diff", "--cached", "--"])
    unstaged = run(["git", "diff", "--"])
    added_lines = extract_added_lines(staged + "\n" + unstaged)

    if not added_lines:
        emit({"permission": "allow"})

    patterns = compile_patterns()
    findings = []
    for line in added_lines:
        for category, pattern in patterns:
            if pattern.search(line):
                sample = line.strip()
                if len(sample) > 120:
                    sample = sample[:117] + "..."
                findings.append((category, sample))
                break

    if findings:
        preview = "; ".join([f"{c}: {s}" for c, s in findings[:3]])
        emit(
            {
                "permission": "deny",
                "user_message": "Branch creation blocked: sensitive data detected in staged/unstaged changes.",
                "agent_message": f"Detected potential secrets/PII before branch creation. Examples: {preview}",
            },
            code=2,
        )

    emit({"permission": "allow"})


if __name__ == "__main__":
    main()
