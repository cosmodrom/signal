# PRISM — Integrations & Event API

This document defines the proposed integration contract. It is a design specification, not a published or working SDK yet.

## 1. Integration types

| Integration | Best use | Delivery |
|---|---|---|
| Browser SDK | Website controls a connected foreground PRISM session | Local browser API |
| Server webhook | Backend sends an event even when the source page is closed | Authenticated relay |
| Android companion | Phone notifications and selected device events | Android Notification Listener |
| n8n workflow | Rules, routing, summaries and cross-service automation | Webhook / HTTP request |
| Media adapter | Approved image, animation or video frame source | Frame or asset input |

## 2. Proposed browser API

Illustrative API:

    await prism.connect();

    prism.send({
      source: "commander",
      type: "notification",
      priority: "high",
      mode: "text",
      title: "Approval required",
      message: "Project Alpha needs your approval",
      duration: 8000
    });

Hybrid avatar + narration:

    prism.send({
      source: "commander",
      type: "avatar-narration",
      mode: "hybrid",
      layout: "avatar-left-text-right",
      image: { kind: "frame", id: "avatar-frame" },
      message: "Your deployment is complete."
    });

These examples establish intent and field names only. The final SDK must define lifecycle, promise behaviour, errors, payload limits, source authentication and supported content formats.

## 3. Proposed event schema

    {
      "schema_version": "1",
      "event_id": "evt_unique_id",
      "source": "commander",
      "type": "notification",
      "created_at": "2026-12-16T12:00:00Z",
      "expires_at": "2026-12-16T12:05:00Z",
      "priority": "high",
      "mode": "text",
      "title": "Approval required",
      "message": "Project Alpha needs your approval",
      "privacy": "normal",
      "display": {
        "duration_ms": 8000,
        "scroll": "left",
        "speed": "normal",
        "interrupt": "if-higher-priority",
        "resume_previous": true
      },
      "target": {
        "panel_group": "default"
      }
    }

### Field semantics
- schema_version: versioned contract.
- event_id: idempotency key.
- source: registered source identifier.
- type: allowlisted event type.
- created_at, expires_at: queue validity.
- priority: critical, high, normal or background.
- mode: text, image, hybrid or media.
- privacy: public, normal, private or sensitive.
- display: optional hints constrained by user policy.
- target: logical panel group, not a raw BLE device ID.

## 4. Source permissions

Each integration receives explicit capabilities: send text; send image or animation; request a hybrid layout; request priority up to a configured ceiling; target a selected panel group; request an interruption; configure only its own source defaults.

A source must never be allowed to override global privacy settings, raise its priority beyond the user's ceiling, or change Bluetooth pairing.

## 5. Security guidance

- Never ship a private server webhook secret in website JavaScript.
- Use a public, scoped client identifier only for low-risk foreground events.
- Use server-side signed requests for privileged events.
- Support revocation and key rotation.
- Apply payload and rate limits.
- Validate image/frame URLs and content types; do not turn PRISM into an unrestricted URL-fetch proxy.
- Strip or redact private content before forwarding from Android.
- Log metadata, not message bodies, by default.

## 6. Notification policy examples

| Event | Suggested priority | Default action |
|---|---|---|
| Emergency alert | Critical | Interrupt |
| Commander approval | High | Interrupt or next |
| SMS from selected contact | High | User-configurable |
| General app notification | Normal | Queue |
| Deployment completed | Normal | Queue / short display |
| Radio visualiser | Background | Resume when queue clears |

The user controls the final mapping. A source may request a priority, but policy decides whether the request is permitted.

## 7. Android notification forwarding

The companion should offer app allowlist/blocklist, contact or sender filters where exposed by the notification, hide message content on lock-screen or in public mode, SMS preview toggle, call notification toggle, quiet hours, pause all forwarding, local-only mode, and clear connection and permission status.

Android Notification Listener access is not a universal API for all phone data. It receives notifications made available by other apps. Some apps hide message content, and some notifications are grouped or redacted. Do not promise full SMS history or arbitrary phone data.

## 8. n8n workflow patterns

1. Commander deployment workflow → webhook → PRISM event.
2. Form submission → validate → send confirmation event.
3. SMS notification from companion → n8n filter → display only if sender is allowlisted.
4. Radio automation → station status change → switch background scene.
5. High-priority project incident → summarise → display short actionable alert.

n8n should route events and apply business logic. BLE packet generation remains inside PRISM's transport layer.
