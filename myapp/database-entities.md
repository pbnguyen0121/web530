# Database Entities for Pet Adoption App

## Overview

This file shows recommended types for Firestore (or similar NoSQL) usage. Use `string`, `number`, `boolean`, `timestamp` (Firestore Timestamp or JS Date), `reference` (DocumentReference), `map` (object), and `array` where appropriate. Prefer `timestamp` for dates and either document-id `string` or `reference` for relationships.

## Entities

### `User`

- `uid` (string) — Firebase Auth UID (document id)
- `email` (string)
- `displayName` (string)
- `role` (string) — `"user"` or `"admin"` (or use `isAdmin` boolean)
- `housing` (string)
- `work` (string)
- `preferredPet` (string)
- `createdAt` (timestamp)

### `Pet`

- `id` (string) — document id
- `name` (string)
- `type` (string) — e.g. `"Dog"` or `"Cat"`
- `breed` (string)
- `age` (number) — years, OR store `dateOfBirth` (timestamp) for precise age
- `dateOfBirth` (timestamp) — optional, preferred over `age` for accuracy
- `colour` (string)
- `behaviour` (string)
- `location` (string) or `location` (map) — e.g. `{ address: string, lat: number, lng: number }`
- `status` (string) — e.g. `"Available"`, `"Pending"`, `"Adopted"`
- `image` (string) — URL
- `description` (string)
- `createdAt` (timestamp)

### `Application`

- `id` (string) — document id
- `userId` (string) or `userRef` (reference)
- `petId` (string) or `petRef` (reference)
- `reason` (string)
- `housing` (string)
- `experience` (string)
- `status` (string) — `"Under Review"`, `"Approved"`, `"Rejected"`
- `submittedAt` (timestamp)

### `Appointment`

- `id` (string) — document id
- `userId` (string) or `userRef` (reference)
- `petId` (string) or `petRef` (reference)
- `scheduledAt` (timestamp) — combine date + time into one field for easier queries
- `location` (string) or map
- `status` (string) — `"Pending"`, `"Approved"`, `"Rejected"`, `"Completed"`
- `requestedAt` (timestamp)

---

## Relationships

- `User` 1 → many `Application` (store `userId` / `userRef` in applications)
- `Pet` 1 → many `Application` (store `petId` / `petRef` in applications)
- `User` 1 → many `Appointment` (store `userId` / `userRef` in appointments)
- `Pet` 1 → many `Appointment` (store `petId` / `petRef` in appointments)

---

## Recommended Firestore collections

- `users` (doc id = `uid`)
- `pets`
- `applications`
- `appointments`

---

## Examples

Store by id (string):

```
{
	userId: "uid_abc123",
	petId: "pet_xyz789",
	submittedAt: Timestamp.now()
}
```

Store by reference (Firestore):

```
{
	userRef: db.doc("users/uid_abc123"),
	petRef: db.doc("pets/pet_xyz789"),
	submittedAt: Timestamp.now()
}
```

Recommendation: for Firestore prefer `DocumentReference` when you want an explicit pointer and `string` ids when you prefer portability. Store dates as `timestamp` and `scheduledAt` as a single datetime rather than separate `date` + `time` fields.
