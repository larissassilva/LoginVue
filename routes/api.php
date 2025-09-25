<?php
// routes/api.php
use App\Http\Controllers\AuthController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::middleware('auth:api')->post('/logout', [AuthController::class, 'logout']);

// Rota protegida para admin
Route::middleware(['auth:api', 'admin'])->get('/admin/dashboard', function() {
    return response()->json(['message' => 'Bem-vindo ao painel administrativo']);
});