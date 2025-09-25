<?php

use Illuminate\Support\Facades\Route;

// Rota para a aplicação Vue.js
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
