<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return ['message' => 'P2P Chat API is running'];
});