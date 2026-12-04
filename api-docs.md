## OpenAPI

GET https://challenge.outsera.tech/v3/api-docs

```
{
  "openapi": "3.1.0",
  "info": {
    "title": "Golden Raspberry Awards API",
    "version": "1",
    "summary": "API documentation."
  },
  "servers": [
    {
      "url": "/",
      "description": "Default Server URL"
    }
  ],
  "paths": {
    "/api/movies": {
      "get": {
        "tags": [
          "movie-resource"
        ],
        "summary": "Movie data",
        "operationId": "find",
        "parameters": [
          {
            "name": "page",
            "in": "query",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "size",
            "in": "query",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          },
          {
            "name": "winner",
            "in": "query",
            "required": false,
            "schema": {
              "type": "boolean"
            }
          },
          {
            "name": "year",
            "in": "query",
            "required": false,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PageMovieResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/movies/{id}": {
      "get": {
        "tags": [
          "movie-resource"
        ],
        "summary": "Movie by Id",
        "operationId": "find_1",
        "parameters": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int64"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MovieResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "404": {
            "description": "Not Found",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/movies/yearsWithMultipleWinners": {
      "get": {
        "tags": [
          "movie-resource"
        ],
        "summary": "Years With Multiple Winners",
        "operationId": "findYearsWithMultipleWinners",
        "responses": {
          "200": {
            "description": "Ok",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/YearsWithMultipleWinnersResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/movies/winnersByYear": {
      "get": {
        "tags": [
          "movie-resource"
        ],
        "summary": "Winners By Year",
        "operationId": "findWinnersByYear",
        "parameters": [
          {
            "name": "year",
            "in": "query",
            "required": true,
            "schema": {
              "type": "integer",
              "format": "int32"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Ok",
            "content": {
              "application/json": {
                "schema": {
                  "type": "array",
                  "items": {
                    "$ref": "#/components/schemas/MovieResponse"
                  }
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/movies/studiosWithWinCount": {
      "get": {
        "tags": [
          "movie-resource"
        ],
        "summary": "Studios With Win Count",
        "operationId": "findStudiosWithWinCount",
        "responses": {
          "200": {
            "description": "Ok",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/StudiosWithWinCountResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/movies/maxMinWinIntervalForProducers": {
      "get": {
        "tags": [
          "movie-resource"
        ],
        "summary": "Max/Min Win Interval For Producers",
        "operationId": "findMaxMinWinIntervalForProducers",
        "responses": {
          "200": {
            "description": "Ok",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MaxMinWinIntervalForProducersResponse"
                }
              }
            }
          },
          "400": {
            "description": "Bad Request",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Internal Server Error",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ApiErrorResponse"
                }
              }
            }
          }
        }
      }
    }
  },
  "components": {
    "schemas": {
      "ApiErrorResponse": {
        "type": "object",
        "properties": {
          "status": {
            "type": "string",
            "enum": [
              "100 CONTINUE",
              "101 SWITCHING_PROTOCOLS",
              "102 PROCESSING",
              "103 EARLY_HINTS",
              "200 OK",
              "201 CREATED",
              "202 ACCEPTED",
              "203 NON_AUTHORITATIVE_INFORMATION",
              "204 NO_CONTENT",
              "205 RESET_CONTENT",
              "206 PARTIAL_CONTENT",
              "207 MULTI_STATUS",
              "208 ALREADY_REPORTED",
              "226 IM_USED",
              "300 MULTIPLE_CHOICES",
              "301 MOVED_PERMANENTLY",
              "302 FOUND",
              "303 SEE_OTHER",
              "304 NOT_MODIFIED",
              "307 TEMPORARY_REDIRECT",
              "308 PERMANENT_REDIRECT",
              "400 BAD_REQUEST",
              "401 UNAUTHORIZED",
              "402 PAYMENT_REQUIRED",
              "403 FORBIDDEN",
              "404 NOT_FOUND",
              "405 METHOD_NOT_ALLOWED",
              "406 NOT_ACCEPTABLE",
              "407 PROXY_AUTHENTICATION_REQUIRED",
              "408 REQUEST_TIMEOUT",
              "409 CONFLICT",
              "410 GONE",
              "411 LENGTH_REQUIRED",
              "412 PRECONDITION_FAILED",
              "413 CONTENT_TOO_LARGE",
              "413 PAYLOAD_TOO_LARGE",
              "414 URI_TOO_LONG",
              "415 UNSUPPORTED_MEDIA_TYPE",
              "416 REQUESTED_RANGE_NOT_SATISFIABLE",
              "417 EXPECTATION_FAILED",
              "418 I_AM_A_TEAPOT",
              "421 MISDIRECTED_REQUEST",
              "422 UNPROCESSABLE_CONTENT",
              "422 UNPROCESSABLE_ENTITY",
              "423 LOCKED",
              "424 FAILED_DEPENDENCY",
              "425 TOO_EARLY",
              "426 UPGRADE_REQUIRED",
              "428 PRECONDITION_REQUIRED",
              "429 TOO_MANY_REQUESTS",
              "431 REQUEST_HEADER_FIELDS_TOO_LARGE",
              "451 UNAVAILABLE_FOR_LEGAL_REASONS",
              "500 INTERNAL_SERVER_ERROR",
              "501 NOT_IMPLEMENTED",
              "502 BAD_GATEWAY",
              "503 SERVICE_UNAVAILABLE",
              "504 GATEWAY_TIMEOUT",
              "505 HTTP_VERSION_NOT_SUPPORTED",
              "506 VARIANT_ALSO_NEGOTIATES",
              "507 INSUFFICIENT_STORAGE",
              "508 LOOP_DETECTED",
              "509 BANDWIDTH_LIMIT_EXCEEDED",
              "510 NOT_EXTENDED",
              "511 NETWORK_AUTHENTICATION_REQUIRED"
            ],
            "example": "NOT_FOUND"
          },
          "timestamp": {
            "type": "string",
            "format": "date-time",
            "example": "2025-01-01 23:59",
            "pattern": "yyyy-MM-dd HH:mm"
          },
          "message": {
            "type": "string",
            "example": "The requested resource could not be found"
          }
        }
      },
      "MovieResponse": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "format": "int64"
          },
          "year": {
            "type": "integer",
            "format": "int32"
          },
          "title": {
            "type": "string"
          },
          "studios": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "producers": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "winner": {
            "type": "boolean"
          }
        }
      },
      "PageMovieResponse": {
        "type": "object",
        "properties": {
          "totalElements": {
            "type": "integer",
            "format": "int64"
          },
          "totalPages": {
            "type": "integer",
            "format": "int32"
          },
          "size": {
            "type": "integer",
            "format": "int32"
          },
          "content": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/MovieResponse"
            }
          },
          "number": {
            "type": "integer",
            "format": "int32"
          },
          "numberOfElements": {
            "type": "integer",
            "format": "int32"
          },
          "sort": {
            "$ref": "#/components/schemas/SortObject"
          },
          "pageable": {
            "$ref": "#/components/schemas/PageableObject"
          },
          "first": {
            "type": "boolean"
          },
          "last": {
            "type": "boolean"
          },
          "empty": {
            "type": "boolean"
          }
        }
      },
      "PageableObject": {
        "type": "object",
        "properties": {
          "offset": {
            "type": "integer",
            "format": "int64"
          },
          "sort": {
            "$ref": "#/components/schemas/SortObject"
          },
          "pageNumber": {
            "type": "integer",
            "format": "int32"
          },
          "pageSize": {
            "type": "integer",
            "format": "int32"
          },
          "paged": {
            "type": "boolean"
          },
          "unpaged": {
            "type": "boolean"
          }
        }
      },
      "SortObject": {
        "type": "object",
        "properties": {
          "empty": {
            "type": "boolean"
          },
          "sorted": {
            "type": "boolean"
          },
          "unsorted": {
            "type": "boolean"
          }
        }
      },
      "YearWithMultipleWinners": {
        "type": "object",
        "properties": {
          "year": {
            "type": "integer",
            "format": "int32"
          },
          "winnerCount": {
            "type": "integer",
            "format": "int64"
          }
        }
      },
      "YearsWithMultipleWinnersResponse": {
        "type": "object",
        "properties": {
          "years": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/YearWithMultipleWinners"
            }
          }
        }
      },
      "StudioCountPerWin": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          },
          "winCount": {
            "type": "integer",
            "format": "int64"
          }
        }
      },
      "StudiosWithWinCountResponse": {
        "type": "object",
        "properties": {
          "studios": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/StudioCountPerWin"
            }
          }
        }
      },
      "MaxMinWinIntervalForProducersResponse": {
        "type": "object",
        "properties": {
          "min": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/ProducerWithInterval"
            }
          },
          "max": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/ProducerWithInterval"
            }
          }
        }
      },
      "ProducerWithInterval": {
        "type": "object",
        "properties": {
          "producer": {
            "type": "string"
          },
          "interval": {
            "type": "integer",
            "format": "int32"
          },
          "previousWin": {
            "type": "integer",
            "format": "int32"
          },
          "followingWin": {
            "type": "integer",
            "format": "int32"
          }
        }
      }
    }
  }
}
```

### Dados de filme

GET https://challenge.outsera.tech/api/movies?page=9&size=99&winner=true&year=2018

```
{
  "content": [],
  "empty": true,
  "first": false,
  "last": true,
  "number": 9,
  "numberOfElements": 0,
  "pageable": {
    "offset": 891,
    "pageNumber": 9,
    "pageSize": 99,
    "paged": true,
    "sort": {
      "empty": true,
      "sorted": false,
      "unsorted": true
    },
    "unpaged": false
  },
  "size": 99,
  "sort": {
    "empty": true,
    "sorted": false,
    "unsorted": true
  },
  "totalElements": 1,
  "totalPages": 1
}
```

### Anos com mais de um vencedor

GET https://challenge.outsera.tech/api/movies/yearsWithMultipleWinners

```
{
  "years": [
    {
      "winnerCount": 2,
      "year": 1986
    },
    {
      "winnerCount": 2,
      "year": 1990
    },
    {
      "winnerCount": 2,
      "year": 2015
    }
  ]
}
```

### Estúdios

GET https://challenge.outsera.tech/api/movies/studiosWithWinCount

```
{
  "studios": [
    {
      "name": "Columbia Pictures",
      "winCount": 7
    },
    {
      "name": "Paramount Pictures",
      "winCount": 6
    },
    {
      "name": "Warner Bros.",
      "winCount": 5
    },
    {
      "name": "20th Century Fox",
      "winCount": 4
    },
    {
      "name": "MGM",
      "winCount": 3
    },
    {
      "name": "Hollywood Pictures",
      "winCount": 2
    },
    {
      "name": "Universal Pictures",
      "winCount": 2
    },
    {
      "name": "Universal Studios",
      "winCount": 2
    },
    {
      "name": "Associated Film Distribution",
      "winCount": 1
    },
    {
      "name": "C2 Pictures",
      "winCount": 1
    },
    {
      "name": "Cannon Films",
      "winCount": 1
    },
    {
      "name": "Castle Rock Entertainment",
      "winCount": 1
    },
    {
      "name": "DreamWorks",
      "winCount": 1
    },
    {
      "name": "First Look Pictures",
      "winCount": 1
    },
    {
      "name": "Focus Features",
      "winCount": 1
    },
    {
      "name": "Franchise Pictures",
      "winCount": 1
    },
    {
      "name": "Hasbro",
      "winCount": 1
    },
    {
      "name": "Nickelodeon Movies",
      "winCount": 1
    },
    {
      "name": "Quality Flix",
      "winCount": 1
    },
    {
      "name": "Relativity Media",
      "winCount": 1
    },
    {
      "name": "Revolution Studios",
      "winCount": 1
    },
    {
      "name": "Samuel Goldwyn Films",
      "winCount": 1
    },
    {
      "name": "Screen Gems",
      "winCount": 1
    },
    {
      "name": "Summit Entertainment",
      "winCount": 1
    },
    {
      "name": "Touchstone Pictures",
      "winCount": 1
    },
    {
      "name": "TriStar Pictures",
      "winCount": 1
    },
    {
      "name": "Triumph Releasing",
      "winCount": 1
    },
    {
      "name": "United Artists",
      "winCount": 1
    }
  ]
}
```

### Intervalo de prêmios

GET https://challenge.outsera.tech/api/movies/maxMinWinIntervalForProducers

```
{
  "min": [
    {
      "producer": "Joel Silver",
      "interval": 1,
      "previousWin": 1990,
      "followingWin": 1991
    }
  ],
  "max": [
    {
      "producer": "Matthew Vaughn",
      "interval": 13,
      "previousWin": 2002,
      "followingWin": 2015
    }
  ]
}
```

### Filme por ano

GET https://challenge.outsera.tech/api/movies/winnersByYear?year=2018

```
[
  {
    "id": 197,
    "year": 2018,
    "title": "Holmes & Watson",
    "studios": [
      "Columbia Pictures"
    ],
    "producers": [
      "Adam McKay",
      "Clayton Townsend",
      "Jimmy Miller",
      "Will Ferrell"
    ],
    "winner": true
  }
]
```
