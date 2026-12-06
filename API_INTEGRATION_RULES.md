# Community Dashboard – API Integration Rules

Community dashboard-e jei API integrate korba, ei rule gula follow korte hobe. Backend Laravel-e lekha.

## 1. Base URL

| Env | Value |
|---|---|
| `VITE_PUBLIC_SERVER_URL` | `http://34.51.74.47/api` |

Shob endpoint `/v1/...` diye shuru hoy. Example: `{{base_url}}/v1/auth/login`.

## 2. Ke dashboard-e dhukte parbe

Shudhu ei duita `user_type` community dashboard access pabe:

| `user_type` | Ke |
|---|---|
| `community_admin` | Community-r main admin (role: `Community`) |
| `community_user` | Community-r staff/committee (role: President, Manager etc.) |

Onno je kono `user_type` (admin, resident, guard...) login korle "Access denied" dekhabe, token save hobe na.

- Rule check hoy login-e ([SignIn.tsx](src/pages/Auth/SignIn.tsx)) ar protita route-e ([ProtectedRoute.tsx](src/Routes/ProtectedRoute.tsx)).
- Allowed list ekjaygay ache: `ALLOWED_USER_TYPES` in [authSession.ts](src/utils/authSession.ts).

## 3. Auth

**Login:** `POST /v1/auth/login`, body `form-data`:

| Key | Value |
|---|---|
| `email` | user-er email |
| `password` | password |

Response-er `data.access_token`, `data.refresh_token`, `data.expires_in` (second) ar `data.user` lage.

**Token pathano:** protita request-e header jay, [baseApi.ts](src/redux/api/baseApi.ts) nijei lagay. Alada kore kichu likhte hobe na.

```
Authorization: Bearer <access_token>
Accept: application/json
```

**Session kothay thake:**
- Access ar refresh token cookie-te thake (`gemini_secure_community_accessToken`, `gemini_secure_community_refreshToken`). Meyad `expires_in` porjonto (14 din).
- User info `localStorage`-e thake (`gemini_secure_community_user`). Component-e `useUserData()` diye nao, er moddhe `userType`, `role`, `permissions` ache.
- Kono API `401` dile session clear hoye `/sign-in`-e chole jay.

## 4. GET API-te `community_id`

`community_admin` ar `community_user`, duijon-er GET call-ei `community_id` jabe. Backend admin-er kach theke-o chay: `/v1/resident` `community_id` chhara call korle bole "The community id field is required."

`community_id` query param hisebe jay. Example:

```
GET /v1/resident?community_id=1&page=1&per_page=10
```

**Eta nije likhte hobe na.** [baseApi.ts](src/redux/api/baseApi.ts) protita GET request-e session-er `community_id` nijei boshay. Logic ache `applyGetParamRules` in [authSession.ts](src/utils/authSession.ts).

**`community_id`-er value kothay theke ashe:**
- Login response-er `data.user.community_id` theke (jemon Phoenix Park Village 1 = `1`). `community_admin` ar `community_user` duijon-er login-ei ashe.
- Login-er shomoy value-ta session-e save hoy. Component-e `useUserData().communityId` diye paba.
- Access token-e community id **nei** (claims-e shudhu `sub` = user id ar `role`), tai token decode kore nite hobe na.
- Login-er `user.id` (jemon admin `2`, president `4`) community id **na**. Oita pathale backend bole "The selected community id is invalid."
- Login response-e kono karone `community_id` na thakle `GET /v1/auth/me`-er `data.community.id` fallback (eta shudhu `community_admin`-er ache).
- Ager theke login kora session-e value na thakle [useCommunitySync](src/hooks/useCommunitySync.ts) `/auth/me` theke bhore dey. `community_user`-er `/auth/me`-e community nei, tai take ekbar logout kore abar login korte hobe.

## 5. Pagination `per_page` (max 10)

Backend list API-te page size-er param `per_page` (kichu purono code-e `limit`). Rule: **max 10**.

| Amra pathai | Backend dey |
|---|---|
| `per_page` ≤ 10 (jemon 5) | Oi koyta (5) |
| `per_page` > 10 (jemon 50) | 10 ta |
| `per_page` pathai na | 10 ta |

Tai:
- Frontend-e `per_page` kokhono 10-er beshi pathabe na. [baseApi.ts](src/redux/api/baseApi.ts) GET request-e 10-er beshi `per_page`/`limit` nijei 10 kore dey (`MAX_PAGE_LIMIT`), tobu component-eo 10 ba kom rakhba.
- Test-e dekha gechhe `/v1/resident?per_page=50` response-e `per_page: 50` ferot dey, mane backend nije ekhono 10-e atkay na. Tai frontend-er ei clamp-ta-i ashol guard.
- Default `per_page: 10` rakho. Kom lagle kom dao.
- Pura list ekbare lagle (dropdown, export) ek call-e paba na. `page` bariye bariye anar kotha bhabte hobe.
- Total count/page shonkha response-er Laravel paginator field (`total`, `last_page`, `per_page`, `current_page`) theke nibe.

## 6. Response format

Shob response ei shape-e ashe:

```json
{
  "success": true,
  "status_code": 200,
  "message": "...",
  "data": { }
}
```

Error-eo same shape, `success: false` ar `message`-e karon thake (jemon login-e `"Invalid email or password."`, status 401). [tryCatchWrapper](src/utils/tryCatchWrapper.ts) `success` ar `message` dekhe toast dey.
