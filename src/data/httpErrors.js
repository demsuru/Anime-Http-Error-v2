export const httpErrors = [
  // 1xx Informational
  { code: 100, name: "Continue", description: "The server received the headers. The client may proceed to send the body.", image: "100.png" },
  { code: 101, name: "Switching Protocols", description: "The server agrees to switch to the protocol requested by the client.", image: "101.png" },
  { code: 102, name: "Processing", description: "The server received the request and is working on it, but no response yet.", image: "102.png" },
  { code: 103, name: "Early Hints", description: "Preloading resources while the server prepares the final response.", image: "103.png" },

  // 2xx Success
  { code: 200, name: "OK", description: "The request was successful. The hero arrived just in time.", image: "200.jpg" },
  { code: 201, name: "Created", description: "A new resource was successfully created. Summoning complete!", image: null },
  { code: 202, name: "Accepted", description: "The request was accepted but not yet processed. The mission has been assigned.", image: "202.png" },
  { code: 204, name: "No Content", description: "Success, but nothing to show. The scroll is blank.", image: "204.jpg" },
  { code: 207, name: "Multi-Status", description: "Response with multiple status codes for multiple sub-operations.", image: "207.png" },

  // 3xx Redirection
  { code: 301, name: "Moved Permanently", description: "The resource moved to a new URL forever. Like a ninja changing villages.", image: null },
  { code: 302, name: "Found", description: "Temporary redirect. The resource is in another castle, but it'll be back.", image: null },
  { code: 304, name: "Not Modified", description: "The resource hasn't changed since last time. The filler arc continues.", image: "304.png" },

  // 4xx Client Errors
  { code: 400, name: "Bad Request", description: "The request has syntax errors or is invalid. The spell was mispronounced.", image: "400.png" },
  { code: 401, name: "Unauthorized", description: "Authentication required. Only the chosen ones may pass.", image: null },
  { code: 402, name: "Payment Required", description: "Payment needed to continue. The dungeon has an entry fee.", image: "402.png" },
  { code: 403, name: "Forbidden", description: "Access denied even if authenticated. This area is off-limits.", image: "403.png" },
  { code: 404, name: "Not Found", description: "The resource doesn't exist. Like searching for Berserk's final arc.", image: null },
  { code: 405, name: "Method Not Allowed", description: "The HTTP method used is not permitted for this resource.", image: "405.png" },
  { code: 406, name: "Not Acceptable", description: "The server cannot produce a response in the requested format.", image: "406.png" },
  { code: 408, name: "Request Timeout", description: "The server waited too long. The protagonist took too long to power up.", image: "408.png" },
  { code: 409, name: "Conflict", description: "Conflict with the current state of the resource. Two simultaneous summonings.", image: null },
  { code: 410, name: "Gone", description: "The resource existed but was permanently deleted. It died in the training arc.", image: "410.png" },
  { code: 414, name: "URI Too Long", description: "The URL is too long to process. The special attack name exceeds the limit.", image: "414.png" },
  { code: 417, name: "Expectation Failed", description: "The server cannot meet the requirements of the Expect header.", image: "417.png" },
  { code: 418, name: "I'm a Teapot", description: "I am a teapot. I cannot brew coffee. RFC 2324 is completely real.", image: "418.png" },
  { code: 421, name: "Misdirected Request", description: "The request was sent to a server that cannot respond to it.", image: "421.png" },
  { code: 422, name: "Unprocessable Entity", description: "The request is well-formed but has semantic errors. The ritual lacked intent.", image: "422.png" },
  { code: 425, name: "Too Early", description: "The server refuses to process a request that might be replayed. Too soon, young one.", image: "425.png" },
  { code: 426, name: "Upgrade Required", description: "The client must switch to a different protocol. You need a power-up.", image: "426.jpg" },
  { code: 428, name: "Precondition Required", description: "The request must be conditional. You must meet the prerequisites first.", image: "428.jpg" },
  { code: 429, name: "Too Many Requests", description: "Too many requests in a short time. The server activates defense mode.", image: "429.png" },
  { code: 451, name: "Unavailable For Legal Reasons", description: "The resource is blocked for legal reasons. Censored by the council.", image: "451.png" },

  // 5xx Server Errors
  { code: 500, name: "Internal Server Error", description: "Something went very wrong on the server. The final boss broke the world.", image: "500.png" },
  { code: 501, name: "Not Implemented", description: "The server doesn't support the required functionality. The power has not been unlocked yet.", image: null },
  { code: 502, name: "Bad Gateway", description: "The server received an invalid response from upstream. The interdimensional portal failed.", image: "502.png" },
  { code: 503, name: "Service Unavailable", description: "The server can't handle the request right now. The hero is in their training arc.", image: "503.png" },
  { code: 504, name: "Gateway Timeout", description: "The gateway didn't get a response in time. The summoning expired before completing.", image: null },
  { code: 505, name: "HTTP Version Not Supported", description: "The server doesn't support the HTTP version used in the request.", image: "505.jpg" },
  { code: 507, name: "Insufficient Storage", description: "The server doesn't have enough space to complete the request.", image: "507.jpg" },
  { code: 508, name: "Loop Detected", description: "The server detected an infinite loop while processing the request. Endless recursion.", image: "508.png" },
];
