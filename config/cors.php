<?php

return [
'paths' => ['api/*', 'sanctum/csrf-cookie'],

'allowed_origins' => ['http://localhost:3000'],
// or, for both http/https:
// 'allowed_origins' => ['http://localhost:3000', 'https://localhost:3000'],

'allowed_methods' => ['*'],
'allowed_headers' => ['*'],

'supports_credentials' => true,
];