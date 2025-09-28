# User API Spec

## Register User

Endpoint: POST /api/users

Request Body:

```json
{
  "username": "yourname",
  "password": "yourpassword",
  "name": "Your Name"
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "yourname",
    "name":"Your Name"
  }
}
```

Response Body (Failed):
```json
{
  "errors": "Username must not black, ..."
}
```


## Login User

Endpoint: POST /api/users/login

Request Body:

```json
{
  "username": "yourname",
  "password": "yourpassword",
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "yourname",
    "name":"Your Name",
    "token": "token123123129721"
  }
}
```

Response Body (Failed):
```json
{
  "errors": "Username or password wrong, ..."
}
```


## Get User

Endpoint: GET /api/users/current

Request Header:
- X-API-TOKEN: token

Response Body (Success):

```json
{
  "data": {
    "username": "yourname",
    "name":"Your Name"
  }
}
```

Response Body (Failed):
```json
{
  "errors": "Unauthorized, ..."
}
```

## Update User

Endpoint: PATCH /api/users/current

Request Header:
- X-API-TOKEN: token

Request Body:

```json
{
  "password": "yourpassword", // tidak wajib
  "name": "Your Name" // tidak wajib
}
```

Response Body (Success):

```json
{
  "data": {
    "username": "yourname",
    "name":"Your Name"
  }
}
```

Response Body (Failed):
```json
{
  "errors": "Unauthorized, ..."
}
```

## Logout User

Endpoint: DELETE /api/users/current

Request Header:
- X-API-TOKEN: token

Response Body (Success):

```json
{
  "data": "OK"
}
```

Response Body (Failed):
```json
{
  "errors": "Unauthorized, ..."
}
```