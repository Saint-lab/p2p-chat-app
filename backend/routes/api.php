<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    
    Route::get('/users/search', [UserController::class, 'search']);
    Route::get('/users/online', [UserController::class, 'getOnlineUsers']);
    Route::post('/users/online', [UserController::class, 'updateOnlineStatus']);
    
    Route::post('/messages/send', [MessageController::class, 'sendMessage']);
    Route::get('/messages/{userId}', [MessageController::class, 'getMessages']);
    Route::get('/messages/undelivered', [MessageController::class, 'getUndeliveredMessages']);
    Route::post('/signaling/offer', [\App\Http\Controllers\SignalingController::class, 'offer']);
    Route::post('/signaling/answer', [\App\Http\Controllers\SignalingController::class, 'answer']);
    Route::post('/signaling/candidate', [\App\Http\Controllers\SignalingController::class, 'candidate']);
    Route::get('/conversations', [MessageController::class, 'getConversations']);
});