# P2P Chat Messaging Application

A simple peer-to-peer (P2P) chat system built with Laravel (backend API) and React (Vite) frontend.
It allows two users to communicate directly without storing messages on a central server, using WebRTC for real-time connections.

## Features

Direct peer-to-peer messaging (no central message storage)

User authentication (via Laravel API)

Real-time connection using WebRTC data channels

Online/offline status tracking

Responsive UI similar to modern chat apps

Profile side panel for selected users

Simple REST endpoints for messaging fallback

| Tool        | Minimum Version |
| ----------- | --------------- |
| PHP         | 8.1+            |
| Composer    | 2.0+            |
| Node.js     | 18+             |
| NPM or Yarn | Latest          |
| MySQL       | 5.7+            |
| Laravel     | 10.x            |


## Tech Stack

### Backend
- Laravel 10
- Laravel Sanctum (API Authentication)
- MySQL
- Pusher (Reverb)

### Frontend
- React 19.2.0
- (State Management)
- Router
- Tailwind CSS
- Axios (HTTP Client)
- Echo
- WebRTC
- Pusher JS


1. Clone the repository:
 - git clone <repository-url>
 - cd p2p-chat
### Backend
 - cd backend
 - composer install
 - cp .env.example .env
 - update .env

APP_NAME=P2PChat
APP_ENV=local
APP_DEBUG=false
APP_URL=http://localhost:8000

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=database name
DB_USERNAME=database username
DB_PASSWORD=database password

BROADCAST_DRIVER=reverb
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MEMCACHED_HOST=127.0.0.1

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
AWS_USE_PATH_STYLE_ENDPOINT=false

PUSHER_APP_ID=local
PUSHER_APP_KEY=local
PUSHER_APP_SECRET=local
PUSHER_HOST=websockets
PUSHER_PORT=6001
PUSHER_SCHEME=http
PUSHER_APP_CLUSTER=mt1

VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_HOST="${PUSHER_HOST}"
VITE_PUSHER_PORT="${PUSHER_PORT}"
VITE_PUSHER_SCHEME="${PUSHER_SCHEME}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"

LARAVEL_WEBSOCKETS_SSL_LOCAL_CERT=
LARAVEL_WEBSOCKETS_SSL_LOCAL_PK=

SANCTUM_STATEFUL_DOMAINS=localhost:3000





REVERB_APP_ID=801439
REVERB_APP_KEY=jwkied2y3tlagjajerb9
REVERB_APP_SECRET=690och7kaeh7uds8acuh
REVERB_HOST="localhost"
REVERB_PORT=8080
REVERB_SCHEME=http

VITE_REVERB_APP_KEY="${REVERB_APP_KEY}"
VITE_REVERB_HOST="${REVERB_HOST}"
VITE_REVERB_PORT="${REVERB_PORT}"
VITE_REVERB_SCHEME="${REVERB_SCHEME}"



 - php artisan key:generate
 ## Update database configuration in .env
    - php artisan migrate
    - php artisan serve
 ## Open Revarb in another new terminal
    - php artisan reverb:start

 ## Frontend (Open in another new terminal)
    - cd frontend
    - npm install
    - Create a .env file
    - VITE_API_BASE_URL=http://localhost:8000/api
    - npm run dev



